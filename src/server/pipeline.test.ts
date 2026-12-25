import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { tryAutoIngestAgentResponse, writeAgentHandoffPackage } from './ai/handoffManager';
import { runPass1Generation } from './ai/passOrchestrator';
import { getAIProviderMode, isGeminiProviderEnabled } from './ai/providerConfig';
import { compileDossierMarkdown } from './export/dossierCompiler';
import { createEmptyBriefInputs, JobRepository } from './jobs/jobRepository';
import {
  getBaseKitCompactTags,
  loadFieldMatrix,
  loadOnDemandPass6Docs,
  validateAndNormalizeRoutingManifest,
} from './loaders/fieldMatrixLoader';
import {
  buildPass1LoreSeedContext,
  getLocationOptions,
  hydratePass2LoreContext,
} from './loaders/loreLoader';
import {
  extractStrategyText,
  listWritingStrategies,
  resolveStrategyFile,
} from './loaders/strategyLoader';

test('strategyLoader lists all 16 writing strategies and extracts .docx and .json cleanly', () => {
  const list = listWritingStrategies();
  assert.equal(list.length, 16);

  const docxMeta = list.find((s) => s.format === 'docx');
  assert.ok(docxMeta, 'Expected .docx white paper');
  const docxText = extractStrategyText(resolveStrategyFile(docxMeta.filename));
  assert.ok(docxText.length > 500, 'Expected extracted text from .docx');

  const jsonMeta = list.find((s) => s.format === 'json');
  assert.ok(jsonMeta, 'Expected .json writing strategy');
  const jsonText = extractStrategyText(resolveStrategyFile(jsonMeta.filename));
  assert.ok(jsonText.length > 500, 'Expected extracted text from .json');

  assert.throws(() => resolveStrategyFile('../00_overview_and_ai_studio_handoff.md'));
});

test('loreLoader loads Severed Valleys locations and hydrates canon + draft entities', () => {
  const locations = getLocationOptions();
  assert.ok(locations.length >= 40, `Expected >=40 Severed Valleys locations, got ${locations.length}`);

  const seedText = buildPass1LoreSeedContext({ locationId: locations[0].id, queryText: 'oakhaven' });
  assert.ok(seedText.includes('SEVERED VALLEYS LORE CATALOG'));
  assert.ok(seedText.includes('LOCATIONS'));
  assert.ok(seedText.includes('NPCS'));

  const hydrated = hydratePass2LoreContext({
    seedIds: [locations[0].id],
    locationId: locations[0].id,
    queryText: 'oakhaven valley',
  });
  assert.ok(hydrated.contextIds.length > 5);
  assert.ok(hydrated.promptText.includes('HYDRATED SEVERED VALLEYS LORE CATALOG RECORDS'));
});

test('fieldMatrixLoader filters Foundry-incompatible/superseded IDs and blocks cross-engine tags', () => {
  const matrix = loadFieldMatrix();
  const excluded = [26, 30, 31, 34, 35, 55, 61, 63, 64, 65, 37, 38, 39];
  for (const badId of excluded) {
    assert.equal(
      matrix.microElements.some((m) => m.id === badId),
      false,
      `Micro-element #${badId} should be excluded`
    );
  }

  const baseKitTags = getBaseKitCompactTags();
  assert.ok(baseKitTags.some((t) => t.tagId === 'recipe:hearing-guards'));
  assert.ok(baseKitTags.some((t) => t.tagId === 'powerup:pu-fear-scroll'));

  // Cross-engine tag must be rejected
  const invalidCheck = validateAndNormalizeRoutingManifest([
    {
      nodeId: 'N1',
      title: 'Tavern Questioning',
      encounterArchetype: 'Social',
      assignedEngine: 'Vanilla Foundry 5e',
      routingRationale: 'Deliberate NPC roleplay',
      selectedTags: [{ tagId: 'recipe:hearing-guards', label: 'Sneak past hearing guards', category: 'recipe' }],
    },
  ]);
  assert.equal(invalidCheck.valid, false);
  assert.ok(invalidCheck.errors.some((e) => e.includes('Cross-engine tag')));

  // Valid strict separation loads ONLY requested tags on demand
  const validManifest = [
    {
      nodeId: 'N1',
      title: 'Council Inquiry',
      encounterArchetype: 'Social',
      assignedEngine: 'Vanilla Foundry 5e' as const,
      routingRationale: 'Dialogue and moral dilemma',
      selectedTags: [{ tagId: 'f5e:social-inquiry', label: 'NPC Dialogue & Social Inquiry', category: 'foundry5e' as const }],
    },
    {
      nodeId: 'N2',
      title: 'Archive Infiltration',
      encounterArchetype: 'Stealth',
      assignedEngine: 'Agro Base Kit' as const,
      routingRationale: 'Real-time multi-wing stealth sweep',
      selectedTags: [
        { tagId: 'recipe:hearing-guards', label: 'Sneak past hearing guards', category: 'recipe' as const },
        { tagId: 'powerup:pu-light-suck', label: 'Light Suck', category: 'powerup' as const },
      ],
    },
  ];
  const validCheck = validateAndNormalizeRoutingManifest(validManifest);
  assert.equal(validCheck.valid, true);

  const onDemand = loadOnDemandPass6Docs(validCheck.normalized);
  assert.ok(onDemand.loadedRefs.some((r) => r.startsWith('f5e:social-inquiry')));
  assert.ok(onDemand.loadedRefs.some((r) => r.startsWith('recipe:hearing-guards')));
  assert.ok(onDemand.loadedRefs.some((r) => r.startsWith('powerup:pu-light-suck')));
  assert.ok(onDemand.docsText.includes('Sneak past hearing guards'));
});

test('JobRepository enforces folder creation, strategy copying, forward-only locking, and deterministic Pass 7 export', () => {
  const tmpJobsDir = fs.mkdtempSync(path.join(os.tmpdir(), 'agro-jobs-test-'));
  try {
    const repo = new JobRepository(tmpJobsDir);
    const created = repo.createJob();
    assert.equal(created.meta.currentPass, 1);
    assert.deepEqual(created.meta.lockedPasses, []);

    // Path traversal blocked
    assert.throws(() => repo.getJob('../escape'));

    // Cannot run Pass 2 before Pass 1 is locked
    assert.throws(() => repo.assertPassIsEditable(created, 2));

    // Copy strategy files into job folder
    const strategies = listWritingStrategies();
    const copied = repo.copyStrategiesToJob(created.meta.jobId, [strategies[0].filename]);
    assert.equal(copied.length, 1);
    const copiedFull = path.join(repo.getJobStrategiesDir(created.meta.jobId), strategies[0].filename);
    assert.equal(fs.existsSync(copiedFull), true);

    // Save & lock Pass 1
    repo.savePass1Draft(created.meta.jobId, {
      status: 'draft',
      lockedAt: null,
      selectedStrategies: copied,
      briefInputs: { ...createEmptyBriefInputs(), genre: 'Mystery', adventureStyle: 'Infiltration' },
      result: {
        workingTitle: 'The Lantern Ledger',
        toneAndStyle: 'Grounded mystery with stealth heist tension',
        loreSeedsUsed: [
          {
            id: 'location.severed-valleys.oakhaven',
            title: 'Oakhaven',
            recordType: 'location',
            editorialStatus: 'canon',
            roleInPremise: 'Border settlement hosting the disputed toll archive.',
          },
        ],
        corePremise: 'A sealed ledger vanishes before the council audit.',
        stakesAndTension: 'Rival auditors arrive at dawn.',
        adventureGoal: 'Recover the ledger and uncover who altered the manifests.',
      },
    });
    const afterLock1 = repo.lockPass(created.meta.jobId, 1);
    assert.equal(afterLock1.meta.currentPass, 2);
    assert.deepEqual(afterLock1.meta.lockedPasses, [1]);

    // Forward-only: cannot edit Pass 1 again after locking
    assert.throws(() => repo.assertPassIsEditable(afterLock1, 1));

    // Walk Passes 2..6 to verify deterministic Pass 7 compilation
    repo.savePass2Draft(created.meta.jobId, {
      status: 'draft',
      lockedAt: null,
      loreContextIds: ['location.severed-valleys.oakhaven'],
      result: {
        causalBackstory: 'An alderman hid emergency grain loans.',
        catalogEntitiesAndMotives: [
          {
            catalogId: 'location.severed-valleys.oakhaven',
            name: 'Oakhaven',
            entityType: 'location',
            editorialStatus: 'canon',
            canonicalRole: 'Valley trade hub',
            storyMotive: 'Protect winter reserves from levy seizure',
          },
        ],
        literaryArchitecture: {
          storyArc: 'Investigation to ethical reveal',
          keyBeats: ['Audit rumor', 'Archive breach', 'Ledger revelation'],
          characterDevelopment: 'Clerk shifts from fear to candor',
          emotionalArc: 'Suspicion to empathy',
          concreteStakes: 'Winter grain supply for three hamlets',
          audienceWantsVsNeeds: 'Wants a clean thief; needs a humane compromise',
        },
        linearTrueStory: 'The clerk staged the theft to buy time before the winter levy.',
        deeperTruthSummary: 'No outside thief exists—the clerk hid the ledger to shield starving hamlets.',
      },
    });
    repo.lockPass(created.meta.jobId, 2);

    repo.savePass3Draft(created.meta.jobId, {
      status: 'draft',
      lockedAt: null,
      candidates: [
        {
          id: 'opt-1',
          angleType: 'Mistaken Culprit',
          surfacePremise: 'Smugglers broke into the archive.',
          partyHook: 'Hired by the nervous bailiff to catch the thieves.',
          apparentGoal: 'Track the smugglers and recover the stolen book.',
          revealAlignment: 'Broken latch was staged from inside.',
        },
      ],
      selectedCandidateId: 'opt-1',
      selectedOpening: {
        id: 'opt-1',
        angleType: 'Mistaken Culprit',
        surfacePremise: 'Smugglers broke into the archive.',
        partyHook: 'Hired by the nervous bailiff to catch the thieves.',
        apparentGoal: 'Track the smugglers and recover the stolen book.',
        revealAlignment: 'Broken latch was staged from inside.',
      },
    });
    repo.lockPass(created.meta.jobId, 3);

    repo.savePass4Draft(created.meta.jobId, {
      status: 'draft',
      lockedAt: null,
      result: {
        openingEntryPoint: {
          location: 'Oakhaven Bailiff Steps',
          setupSummary: 'Rain-slicked courtyard where the bailiff briefs the party.',
          initialNodeIds: ['N1', 'N2'],
        },
        nodes: [
          {
            nodeId: 'N1',
            title: 'Bailiff Office',
            surfaceExpectation: 'Inspect the burglary report.',
            hiddenTruthFragment: 'Latch marks come from inside the room.',
            catalogEntitiesPresent: [
              { catalogId: 'location.severed-valleys.oakhaven', name: 'Oakhaven Clerk', behaviorSignal: 'Hides ink-stained sleeves' },
            ],
            discoveryChannels: {
              npcCues: ['Clerk avoids naming the night watchman.'],
              environmentalCues: ['Splinters lie outside the window sill.'],
              literalHandouts: [{ title: 'Torn Tally Slip', description: 'Unlisted grain shipment to North Ridge.' }],
            },
            connections: [{ targetNodeId: 'N2', leadOrTrigger: 'Wax seal points to the Old Granary Wing' }],
          },
          {
            nodeId: 'N2',
            title: 'Old Granary Wing',
            surfaceExpectation: 'Smuggler stash house.',
            hiddenTruthFragment: 'Community emergency store guarded by volunteers.',
            catalogEntitiesPresent: [],
            discoveryChannels: {
              npcCues: ['Volunteers whistle warning tones rather than drawing blades.'],
              environmentalCues: ['Chalk tallies track family rations, not black-market coin.'],
              literalHandouts: [{ title: 'True Ledger', description: 'Signed pledges from three valley elders.' }],
            },
            connections: [],
          },
        ],
        convergenceAndReveal: {
          triggerCondition: 'Party confronts the clerk with the True Ledger.',
          revelationSynthesis: 'The burglary was a desperate delay tactic.',
          decisiveChoices: ['Turn in the ledger', 'Negotiate an amended audit'],
        },
      },
    });
    repo.lockPass(created.meta.jobId, 4);

    repo.savePass5Draft(created.meta.jobId, {
      status: 'draft',
      lockedAt: null,
      result: {
        sceneRoutingManifest: [
          {
            nodeId: 'N1',
            title: 'Bailiff Office',
            encounterArchetype: 'Social',
            assignedEngine: 'Vanilla Foundry 5e',
            routingRationale: 'Slow inquiry and dialogue cues.',
            selectedTags: [{ tagId: 'f5e:social-inquiry', label: 'NPC Dialogue & Social Inquiry', category: 'foundry5e' }],
          },
          {
            nodeId: 'N2',
            title: 'Old Granary Wing',
            encounterArchetype: 'Stealth',
            assignedEngine: 'Agro Base Kit',
            routingRationale: 'Multi-room real-time stealth sweep.',
            selectedTags: [{ tagId: 'recipe:hearing-guards', label: 'Sneak past hearing guards', category: 'recipe' }],
          },
        ],
        handoffAndChapterFlow: '5e setup (N1) hands cleanly into Base Kit granary stealth (N2) and returns to 5e reveal.',
      },
    });
    repo.lockPass(created.meta.jobId, 5);

    repo.savePass6Draft(created.meta.jobId, {
      status: 'draft',
      lockedAt: null,
      loadedRecipeRefs: ['f5e:social-inquiry', 'recipe:hearing-guards'],
      result: {
        sceneSpecs: [
          {
            nodeId: 'N1',
            title: 'Bailiff Office',
            assignedEngine: 'Vanilla Foundry 5e',
            appliedTags: ['f5e:social-inquiry'],
            entryState: 'Party accepts the bailiff contract.',
            exitHandoffState: 'Party learns of the Granary Wing.',
            foundry5eSpec: {
              readAloud: 'Wet ledger paper smells of cedar and candle wax.',
              situation: 'The clerk nervously obscures the inside latch.',
              dialogueAndInquiryBeats: ['Insight DC 13 notices rehearsed timeline.'],
              skillChecksAndHazards: ['Investigation DC 12 spots outward splinters.'],
              handoutDelivery: ['Show Torn Tally Slip Journal Entry.'],
              tacticalCombatSetup: null,
              outcomes: { success: 'Clean lead to N2.', failure: 'Watch alert increases.' },
            },
            baseKitSpec: null,
          },
          {
            nodeId: 'N2',
            title: 'Old Granary Wing',
            assignedEngine: 'Agro Base Kit',
            appliedTags: ['recipe:hearing-guards'],
            entryState: 'Party slips through the side yard at dusk.',
            exitHandoffState: 'Party returns to 5e with True Ledger and alarm state.',
            foundry5eSpec: null,
            baseKitSpec: {
              sceneRoleAndRevealFragment: 'Expected smuggler den reveals community grain reserve.',
              connectedAreasAndEnvCues: {
                areas: ['Loading Shed', 'Grain Loft', 'Hidden Tally Alcove'],
                atmosphereAndAudioVfx: 'Creaking floorboards, rain on slate, lantern cones.',
                silentVisualCues: ['Family names chalked on sacks', 'No weapons racks'],
              },
              catalogNpcsAndPhysicalRoles: [
                { name: 'Volunteer Watch', loreFit: 'Local farmers', realtimePattern: 'Patrols loft loop and investigates loud steps' },
              ],
              objectivesHandoutsAndHiddenDiscovery: {
                primaryGoal: 'Locate the missing ledger.',
                handouts: ['True Ledger'],
                flankingOrSecretDiscovery: 'Proximity-revealed trapdoor holding signed elder pledges.',
              },
              outcomesBackTo5e: {
                cleanSuccess: 'Unseen extraction; full leverage in 5e reveal.',
                messySuccess: 'Ledger recovered but elders arrive alerted.',
                caughtOrRetreat: 'Non-lethal confrontation triggers immediate 5e ethical dilemma.',
              },
            },
          },
        ],
      },
    });
    const finalLocked = repo.lockPass(created.meta.jobId, 6);
    assert.equal(finalLocked.meta.currentPass, 7);

    const compiled = compileDossierMarkdown(finalLocked);
    assert.match(compiled.filename, /^\d{4}-\d{2}-\d{2}_the_lantern_ledger_Dossier\.md$/);
    assert.ok(compiled.markdown.includes('# The Lantern Ledger'));
    assert.ok(compiled.markdown.includes('## Section 1 — Lore-Seeded Premise (Pass 1)'));
    assert.ok(compiled.markdown.includes('## Section 6 — Technical Scene Specifications (Pass 6)'));
    assert.ok(compiled.markdown.includes('Proximity-revealed trapdoor holding signed elder pledges.'));

    const exported = repo.saveExportedMarkdown(created.meta.jobId, compiled.filename, compiled.markdown);
    assert.equal(exported.state.meta.status, 'exported');
    assert.equal(fs.existsSync(exported.filePath), true);
  } finally {
    fs.rmSync(tmpJobsDir, { recursive: true, force: true });
  }
});

test('Agent handoff mode deactivates Gemini by default, writes prompt package, and auto-ingests response JSON', async () => {
  const prevProvider = process.env.AI_PROVIDER;
  delete process.env.AI_PROVIDER;

  const tmpJobsDir = fs.mkdtempSync(path.join(os.tmpdir(), 'agro-handoff-test-'));
  try {
    assert.equal(getAIProviderMode(), 'agent-handoff');
    assert.equal(isGeminiProviderEnabled(), false);

    const repo = new JobRepository(tmpJobsDir);
    const created = repo.createJob();
    assert.equal(created.meta.heroImage, null);
    assert.equal(repo.resolveJobHeroImageFile(created.meta.jobId), null);

    const strategies = listWritingStrategies();
    const copied = repo.copyStrategiesToJob(created.meta.jobId, [strategies[1].filename]);

    const outcome = await runPass1Generation({
      mode: 'generate',
      strategyFilenames: copied.map((s) => s.filename),
      strategiesDir: repo.getJobStrategiesDir(created.meta.jobId),
      briefInputs: { ...createEmptyBriefInputs(), genre: 'Mystery' },
    });
    assert.equal(outcome.kind, 'handoff');

    const saved = repo.savePass1Draft(created.meta.jobId, {
      status: 'empty',
      lockedAt: null,
      selectedStrategies: copied,
      briefInputs: { ...createEmptyBriefInputs(), genre: 'Mystery' },
      result: null,
      previousTitles: [],
    });

    const pending = writeAgentHandoffPackage({
      jobRepo: repo,
      job: saved,
      pkg: outcome.promptPackage,
    });
    repo.setPendingHandoff(created.meta.jobId, pending);

    const handoffDir = repo.getJobHandoffDir(created.meta.jobId);
    assert.equal(fs.existsSync(path.join(handoffDir, 'pass_1_request.md')), true);
    assert.equal(fs.existsSync(path.join(handoffDir, 'pass_1_schema.json')), true);
    assert.equal(fs.existsSync(path.join(tmpJobsDir, 'ACTIVE_REQUEST.json')), true);

    // Simulate agent writing the Pass 1 response JSON file
    const agentOutput = {
      workingTitle: 'Echoes of the Floodgate',
      toneAndStyle: 'Grounded valley investigation',
      loreSeedsUsed: [
        {
          id: 'location.severed-valleys.oakhaven',
          title: 'Oakhaven',
          recordType: 'location',
          editorialStatus: 'canon',
          roleInPremise: 'Floodgate settlement',
        },
      ],
      corePremise: 'Nightly water-level drops reveal submerged survey stones.',
      stakesAndTension: 'Spring melt threatens the lower terrace within forty-eight hours.',
      adventureGoal: 'Find who is draining the lock and why.',
    };
    fs.writeFileSync(
      path.join(handoffDir, 'pass_1_response.json'),
      JSON.stringify(agentOutput, null, 2),
      'utf8'
    );

    const ingested = tryAutoIngestAgentResponse(repo, created.meta.jobId);
    assert.equal(ingested.meta.pendingHandoff, null);
    assert.equal(ingested.meta.workingTitle, 'Echoes of the Floodgate');
    assert.equal(ingested.meta.heroImage, null);
    assert.equal(ingested.pass1.status, 'draft');
    assert.equal(ingested.pass1.result?.workingTitle, 'Echoes of the Floodgate');
    assert.equal(fs.existsSync(path.join(handoffDir, 'pass_1_response.json')), false);
    assert.equal(fs.existsSync(path.join(handoffDir, 'pass_1_response.imported.json')), true);
    assert.equal(fs.existsSync(path.join(tmpJobsDir, 'ACTIVE_REQUEST.json')), false);

    // Lock Pass 1 and verify Pass 2 hero image syncs when assets/hero.png is written
    repo.lockPass(created.meta.jobId, 1);
    repo.savePass2Draft(created.meta.jobId, {
      status: 'draft',
      lockedAt: null,
      loreContextIds: ['location.severed-valleys.oakhaven'],
      result: {
        causalBackstory: 'An engineer secretly lowers the sluice each dusk.',
        catalogEntitiesAndMotives: [],
        literaryArchitecture: {
          storyArc: 'Mystery to rescue',
          keyBeats: ['Drop', 'Discovery'],
          characterDevelopment: 'Steward confesses',
          emotionalArc: 'Dread to resolve',
          concreteStakes: 'Terrace flood',
          audienceWantsVsNeeds: 'Wants saboteur; needs engineering fix',
        },
        linearTrueStory: 'A hidden cracked brace forces nightly pressure relief.',
        deeperTruthSummary: 'Draining prevents catastrophic dam collapse.',
        heroImagePrompt: 'Misty valley stone floodgate at blue twilight with warm lantern glow.',
        heroImageCaption: 'Twilight over the Oakhaven floodgate as water recedes from ancient markers.',
      },
    });
    fs.writeFileSync(path.join(repo.getJobAssetsDir(created.meta.jobId), 'hero.png'), Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
    const synced = tryAutoIngestAgentResponse(repo, created.meta.jobId);
    assert.ok(synced.meta.heroImage);
    assert.equal(synced.meta.heroImage?.relativePath, 'assets/hero.png');
    assert.equal(
      synced.meta.heroImage?.caption,
      'Twilight over the Oakhaven floodgate as water recedes from ancient markers.'
    );
  } finally {
    if (prevProvider !== undefined) process.env.AI_PROVIDER = prevProvider;
    fs.rmSync(tmpJobsDir, { recursive: true, force: true });
  }
});

test('JobRepository.renameJob permanently overrides workingTitle across Pass 1 and Pass 7 export', () => {
  const tmpJobsDir = fs.mkdtempSync(path.join(os.tmpdir(), 'agro-rename-test-'));
  try {
    const repo = new JobRepository(tmpJobsDir);
    const created = repo.createJob();
    assert.equal(created.meta.workingTitle, 'Untitled Adventure Dossier');

    assert.throws(() => repo.renameJob(created.meta.jobId, '   '));

    const renamed = repo.renameJob(created.meta.jobId, '  The Sunken Watchtower  ');
    assert.equal(renamed.meta.workingTitle, 'The Sunken Watchtower');
    assert.equal(renamed.meta.customTitleLocked, true);

    // Persisted on disk across reloads
    const reloaded = repo.getJob(created.meta.jobId);
    assert.equal(reloaded.meta.workingTitle, 'The Sunken Watchtower');
    assert.equal(reloaded.meta.customTitleLocked, true);

    // Saving & locking Pass 1 with a different AI workingTitle must NOT overwrite the human-chosen name
    repo.savePass1Draft(created.meta.jobId, {
      status: 'draft',
      lockedAt: null,
      selectedStrategies: [],
      briefInputs: createEmptyBriefInputs(),
      result: {
        workingTitle: 'AI Suggested Title',
        toneAndStyle: 'Mystery',
        loreSeedsUsed: [],
        corePremise: 'Premise',
        stakesAndTension: 'Stakes',
        adventureGoal: 'Goal',
      },
    });
    const afterLock = repo.lockPass(created.meta.jobId, 1);
    assert.equal(afterLock.meta.workingTitle, 'The Sunken Watchtower');
    assert.equal(afterLock.meta.customTitleLocked, true);

    const compiled = compileDossierMarkdown(afterLock);
    assert.match(compiled.filename, /^\d{4}-\d{2}-\d{2}_the_sunken_watchtower_Dossier\.md$/);
    assert.ok(compiled.markdown.startsWith('# The Sunken Watchtower\n'));
  } finally {
    fs.rmSync(tmpJobsDir, { recursive: true, force: true });
  }
});
