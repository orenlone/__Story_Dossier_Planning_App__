import type {
  FullJobState,
  OpeningCandidate,
  Pass1BriefInputs,
  Pass1Result,
  Pass2Result,
  Pass4Result,
  Pass5Result,
  Pass6Result,
} from '../../shared/types';
import { generateStructuredPass } from './geminiClient';
import type { PassPromptPackage } from './handoffManager';
import { isGeminiProviderEnabled } from './providerConfig';
import {
  formatPass5CompactPromptIndex,
  loadEncounterStrategyDocs,
  loadOnDemandPass6Docs,
  validateAndNormalizeRoutingManifest,
} from '../loaders/fieldMatrixLoader';
import { buildPass1LoreSeedContext, hydratePass2LoreContext } from '../loaders/loreLoader';
import { loadStrategiesPromptText } from '../loaders/strategyLoader';

const GLOBAL_GUARDRAILS = `
GLOBAL CREATIVE GUARDRAILS (MANDATORY):
1. Locked Outputs, Open Interpretation: Never delete, overwrite, or omit locked prior pass decisions. Treat them as canonical inspiration to interpret expansively.
2. Tone Calibration: Never equate "higher stakes" with gore, murder, or plague. Dial tension through concrete narrative and physical stakes (patrol timing, rival factions, ticking clocks, secrets, reputation, vulnerability).
3. No Market Judgment: Generate bold, creative material on its dramatic merits. Never filter or editorialize about commercial appeal or taste.
4. Strict 5e vs. Agro Base Kit Separation: Vanilla Foundry 5e and Agro Base Kit are never mixed inside the same scene. They run fine independently and hand off cleanly between chapters.
`.trim();

export type OrchestratorOutcome<T> =
  | { kind: 'completed'; data: T }
  | { kind: 'handoff'; promptPackage: PassPromptPackage };

export function buildPass1PromptPackage(params: {
  mode: 'generate' | 'reroll' | 'remix';
  strategyFilenames: string[];
  strategiesDir: string;
  briefInputs: Pass1BriefInputs;
  previousResult?: Pass1Result | null;
  previousTitles?: string[];
}): PassPromptPackage {
  const strategiesText = loadStrategiesPromptText(params.strategyFilenames, params.strategiesDir, 18000);
  const queryParts = [
    params.briefInputs.conceptSeed,
    params.briefInputs.genre,
    params.briefInputs.adventureStyle,
    params.briefInputs.locationTitle,
    params.briefInputs.notes,
  ].filter(Boolean);

  const loreSeedText = buildPass1LoreSeedContext({
    locationId: params.briefInputs.locationId || undefined,
    queryText: queryParts.join(' '),
    randomize: params.mode === 'reroll' || params.mode === 'remix',
  });

  let modeInstruction = 'Generate a strong, distinctive, lore-seeded 5e adventure premise.';
  if (params.mode === 'reroll') {
    modeInstruction = `RE-ROLL MODE: Generate a COMPLETELY DIFFERENT adventure premise with a fresh angle, different faction/NPC focus, and distinct core tension. Do NOT reuse any of these prior titles or premises: ${(params.previousTitles ?? []).join('; ')}`;
  } else if (params.mode === 'remix' && params.previousResult) {
    modeInstruction = `REMIX MODE: Stay in a similar creative neighborhood and vibe as the previous premise ("${params.previousResult.workingTitle}"), but throw in 2-3 bold random creative twists (e.g., shift a faction motive, introduce an unexpected Severed Valleys catalog entity, or flip the central pressure point). Previous premise for remix reference: ${params.previousResult.corePremise}`;
  }

  const systemInstruction = `You are the Pass 1 Agent of the 5e + Agro Base Kit Adventure Dossier Builder.
Your sole job is Pass 1: Strategy Selection & Lore-Seeded Premise.
- Follow the selected Writing Strategy white paper(s) faithfully.
- Ground the premise in specific Severed Valleys Lore Catalog entries (both canon and draft entries are valid).
- Frame a playable D&D 5e situation with clear stakes and dramatic potential, WITHOUT writing the full linear story or spoiling the final plot sequence (Pass 2 handles the full linear draft).
${GLOBAL_GUARDRAILS}`;

  const userPrompt = `MODE: ${modeInstruction}

USER BRIEF INPUTS:
- Concept Seed / Spark: ${params.briefInputs.conceptSeed || '(Open — surprise me)'}
- Genre: ${params.briefInputs.genre || '(Open)'}
- Adventure Style / Vibe: ${params.briefInputs.adventureStyle || '(Open)'}
- Preferred Severed Valleys Location: ${params.briefInputs.locationTitle || params.briefInputs.locationId || '(Any location in Severed Valleys)'}
- Target Party Level: ${params.briefInputs.partyLevel || '(Flexible 5e tier)'}
- Additional Notes: ${params.briefInputs.notes || '(None)'}

${strategiesText}

${loreSeedText}`;

  const schema = {
    type: 'object',
    properties: {
      workingTitle: { type: 'string', description: 'Evocative, concise working title for this adventure.' },
      toneAndStyle: { type: 'string', description: 'Genre, vibe, and tonal register.' },
      loreSeedsUsed: {
        type: 'array',
        description: '3 to 6 specific Severed Valleys Lore Catalog entries woven into this premise.',
        items: {
          type: 'object',
          properties: {
            id: { type: 'string', description: 'Exact catalog ID from the seed list.' },
            title: { type: 'string' },
            recordType: { type: 'string' },
            editorialStatus: { type: 'string' },
            roleInPremise: { type: 'string' },
          },
          required: ['id', 'title', 'recordType', 'editorialStatus', 'roleInPremise'],
        },
      },
      corePremise: {
        type: 'string',
        description: 'A rich 1-2 paragraph complex premise establishing the situation, hidden tension, and dramatic potential without writing the full linear story.',
      },
      stakesAndTension: { type: 'string', description: 'Concrete physical, social, or ticking-clock stakes.' },
      adventureGoal: { type: 'string', description: 'Clear playable D&D 5e party goal.' },
    },
    required: ['workingTitle', 'toneAndStyle', 'loreSeedsUsed', 'corePremise', 'stakesAndTension', 'adventureGoal'],
  };

  return {
    passNumber: 1,
    mode: params.mode,
    systemInstruction,
    userPrompt,
    schema,
    summaryNote: `${params.strategyFilenames.length} writing ${params.strategyFilenames.length === 1 ? 'strategy' : 'strategies'} copied + Severed Valleys lore seeds bundled (${params.mode}).`,
  };
}

export async function runPass1Generation(params: {
  mode: 'generate' | 'reroll' | 'remix';
  strategyFilenames: string[];
  strategiesDir: string;
  briefInputs: Pass1BriefInputs;
  previousResult?: Pass1Result | null;
  previousTitles?: string[];
}): Promise<OrchestratorOutcome<Pass1Result>> {
  const promptPackage = buildPass1PromptPackage(params);
  if (!isGeminiProviderEnabled()) {
    return { kind: 'handoff', promptPackage };
  }

  const data = await generateStructuredPass<Pass1Result>({
    systemInstruction: promptPackage.systemInstruction,
    userPrompt: promptPackage.userPrompt,
    schema: promptPackage.schema,
    thinkingLevel: 'medium',
  });
  return { kind: 'completed', data };
}

export function buildPass2PromptPackage(params: {
  job: FullJobState;
  strategiesDir: string;
  mode: 'generate' | 'reroll';
}): { loreContextIds: string[]; promptPackage: PassPromptPackage } {
  const p1 = params.job.pass1;
  if (!p1.result) throw new Error('Pass 1 result is missing.');

  const strategyFilenames = p1.selectedStrategies.map((s) => s.filename);
  const strategiesText = loadStrategiesPromptText(strategyFilenames, params.strategiesDir, 18000);

  const seedIds = p1.result.loreSeedsUsed.map((s) => s.id);
  const queryText = [
    p1.result.workingTitle,
    p1.result.corePremise,
    p1.result.stakesAndTension,
    p1.briefInputs.locationTitle,
  ].join(' ');

  const { contextIds, promptText: loreText } = hydratePass2LoreContext({
    seedIds,
    locationId: p1.briefInputs.locationId || undefined,
    queryText,
  });

  const systemInstruction = `You are the Pass 2 Agent: Linear Story Draft & Hero Artwork Brief.
Your sole job is to build the complete, internally consistent LINEAR TRUE STORY that underlies the adventure, plus a painterly 16:9 Hero Image art brief derived from the locked Pass 1 premise.
- Follow the locked Pass 1 premise and selected Writing Strategy white paper(s) faithfully.
- Ground all major people (NPCs), monsters/creatures, factions, and locations directly in the hydrated Severed Valleys Lore Catalog records (canon & draft). Mark any invented connective characters/details as "invented-connective".
- Build deliberate literary & emotional architecture (story arc, beats, character development, emotional arc, concrete stakes, audience wants vs. needs).
- Establish a causal deeper truth capable of supporting an earned reveal later without coincidence.
- Write a vivid, atmospheric 16:9 painterly concept-art prompt ("heroImagePrompt") grounded in the Pass 1 premise, Severed Valleys environment, lighting, and central dramatic mood—explicitly avoiding text, typography, watermarks, UI borders, or gore—plus a 1-sentence caption ("heroImageCaption").
${GLOBAL_GUARDRAILS}`;

  const userPrompt = `${params.mode === 'reroll' ? 'RE-ROLL MODE: Take a fresh, bold narrative interpretation of the locked Pass 1 premise while honoring all locked seeds.' : 'Develop the locked Pass 1 premise into the full Linear True Story.'}

LOCKED PASS 1 OUTPUT:
${JSON.stringify(p1, null, 2)}

${strategiesText}

${loreText}`;

  const schema = {
    type: 'object',
    properties: {
      causalBackstory: { type: 'string', description: 'Past decisions, motives, and history creating the present situation.' },
      catalogEntitiesAndMotives: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            catalogId: { type: 'string' },
            name: { type: 'string' },
            entityType: { type: 'string' },
            editorialStatus: { type: 'string' },
            canonicalRole: { type: 'string' },
            storyMotive: { type: 'string' },
          },
          required: ['catalogId', 'name', 'entityType', 'editorialStatus', 'canonicalRole', 'storyMotive'],
        },
      },
      literaryArchitecture: {
        type: 'object',
        properties: {
          storyArc: { type: 'string' },
          keyBeats: { type: 'array', items: { type: 'string' } },
          characterDevelopment: { type: 'string' },
          emotionalArc: { type: 'string' },
          concreteStakes: { type: 'string' },
          audienceWantsVsNeeds: { type: 'string' },
        },
        required: [
          'storyArc',
          'keyBeats',
          'characterDevelopment',
          'emotionalArc',
          'concreteStakes',
          'audienceWantsVsNeeds',
        ],
      },
      linearTrueStory: {
        type: 'string',
        description: 'Complete multi-paragraph narrative account of what is truly happening from beginning to hidden truth.',
      },
      deeperTruthSummary: {
        type: 'string',
        description: 'Crisp 2-3 sentence distillation of the hidden truth that Pass 3 will conceal and Pass 4 will fracture.',
      },
      heroImagePrompt: {
        type: 'string',
        description:
          'Rich 16:9 painterly fantasy concept-art prompt grounded in the locked Pass 1 premise and Severed Valleys setting (lighting, environment, focal subject, mood; no text or UI).',
      },
      heroImageCaption: {
        type: 'string',
        description: 'Concise single-sentence evocative caption for the adventure hero artwork.',
      },
    },
    required: [
      'causalBackstory',
      'catalogEntitiesAndMotives',
      'literaryArchitecture',
      'linearTrueStory',
      'deeperTruthSummary',
      'heroImagePrompt',
      'heroImageCaption',
    ],
  };

  return {
    loreContextIds: contextIds,
    promptPackage: {
      passNumber: 2,
      mode: params.mode,
      systemInstruction,
      userPrompt,
      schema,
      summaryNote: `Locked Pass 1 + ${strategyFilenames.length} strategy docs + ${contextIds.length} hydrated Severed Valleys catalog records bundled (includes 16:9 Hero Image generation).`,
    },
  };
}

export async function runPass2Generation(params: {
  job: FullJobState;
  strategiesDir: string;
  mode: 'generate' | 'reroll';
}): Promise<{ loreContextIds: string[]; outcome: OrchestratorOutcome<Pass2Result> }> {
  const { loreContextIds, promptPackage } = buildPass2PromptPackage(params);
  if (!isGeminiProviderEnabled()) {
    return { loreContextIds, outcome: { kind: 'handoff', promptPackage } };
  }

  const data = await generateStructuredPass<Pass2Result>({
    systemInstruction: promptPackage.systemInstruction,
    userPrompt: promptPackage.userPrompt,
    schema: promptPackage.schema,
    thinkingLevel: 'medium',
  });
  return { loreContextIds, outcome: { kind: 'completed', data } };
}

export function buildPass3PromptPackage(params: {
  job: FullJobState;
  mode: 'generate' | 'reroll';
}): PassPromptPackage {
  const systemInstruction = `You are the Pass 3 Agent: Flawed Opening Premises.
Your sole job is to conceal Pass 2's Linear True Story behind 4 distinct, playable surface-level misunderstandings, red herrings, or cover stories.
- Each candidate must use a DIFFERENT distortion type (e.g., misread omen, half-truth from an interested catalog NPC, official cover story, mistaken culprit, incomplete rumor).
- Each option must arise naturally from the exact facts and catalog entities locked in Pass 2.
- Anchor why the 5e party gets involved and their immediate apparent goal.
- Keep entry immediately graspable at the table without a mythology lecture, and ensure Pass 2's truth later reinterprets opening facts cleanly without coincidence.
${GLOBAL_GUARDRAILS}`;

  const userPrompt = `${params.mode === 'reroll' ? 'RE-ROLL MODE: Generate 4 brand-new, distinctly different flawed opening angles than before.' : 'Generate 4 distinct candidate flawed opening premises.'}

LOCKED PASS 1:
${JSON.stringify(params.job.pass1.result, null, 2)}

LOCKED PASS 2 (HIDDEN TRUE STORY):
${JSON.stringify(params.job.pass2.result, null, 2)}`;

  const schema = {
    type: 'object',
    properties: {
      candidates: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            id: { type: 'string', description: 'opt-1, opt-2, opt-3, or opt-4' },
            angleType: { type: 'string', description: 'Short label for the distortion type.' },
            surfacePremise: { type: 'string', description: 'What the party and their initial contact believe is happening.' },
            partyHook: { type: 'string', description: 'Why the 5e party gets pulled in.' },
            apparentGoal: { type: 'string', description: 'What the party initially thinks they need to accomplish.' },
            revealAlignment: { type: 'string', description: 'How discovering Pass 2 truth reframes these opening facts cleanly.' },
          },
          required: ['id', 'angleType', 'surfacePremise', 'partyHook', 'apparentGoal', 'revealAlignment'],
        },
      },
    },
    required: ['candidates'],
  };

  return {
    passNumber: 3,
    mode: params.mode,
    systemInstruction,
    userPrompt,
    schema,
    summaryNote: 'Locked Pass 1 & Pass 2 true story bundled to craft 4 distinct flawed opening premises.',
  };
}

export async function runPass3Generation(params: {
  job: FullJobState;
  mode: 'generate' | 'reroll';
}): Promise<OrchestratorOutcome<OpeningCandidate[]>> {
  const promptPackage = buildPass3PromptPackage(params);
  if (!isGeminiProviderEnabled()) {
    return { kind: 'handoff', promptPackage };
  }

  const out = await generateStructuredPass<{ candidates: OpeningCandidate[] }>({
    systemInstruction: promptPackage.systemInstruction,
    userPrompt: promptPackage.userPrompt,
    schema: promptPackage.schema,
    thinkingLevel: 'medium',
  });

  const data = (out.candidates ?? []).map((c, idx) => ({
    ...c,
    id: c.id || `opt-${idx + 1}`,
  }));
  return { kind: 'completed', data };
}

export function buildPass4PromptPackage(params: {
  job: FullJobState;
  mode: 'generate' | 'reroll';
}): PassPromptPackage {
  const systemInstruction = `You are the Pass 4 Agent: Non-Linear Story Nodes.
Your sole job is to SCRAP the fixed linear sequence of Pass 2 and fracture its hidden truth into a connected, non-linear web of 5 to 7 explorable story nodes (N1 through N7).
- Every node must distribute discoverable truth fragments across THREE channels:
  1. NPC Cues (dialogue, evasions, behaviors of locked catalog NPCs)
  2. Environmental Cues (2-3 silent visual/scenery details)
  3. Literal Handouts (tangible in-world notes, letters, ledgers, maps, signets)
- Define explicit non-linear connections between Node IDs so players can explore in multiple orders.
- STRICT ZERO-MECHANICS RULE: Do NOT include D&D 5e DCs, saving throws, combat stat blocks, Foundry rules, or Agro Base Kit components in Pass 4. Focus purely on story, world state, people, scenery, and props.
${GLOBAL_GUARDRAILS}`;

  const userPrompt = `${params.mode === 'reroll' ? 'RE-ROLL MODE: Design a fresh non-linear node topology with distinct exploration routes.' : 'Dismantle the linear plot into a non-linear web of story nodes.'}

LOCKED PASS 1:
${JSON.stringify(params.job.pass1.result, null, 2)}

LOCKED PASS 2 (TRUE STORY & ENTITIES):
${JSON.stringify(params.job.pass2.result, null, 2)}

LOCKED PASS 3 (CHOSEN FLAWED OPENING PREMISE):
${JSON.stringify(params.job.pass3.selectedOpening, null, 2)}`;

  const schema = {
    type: 'object',
    properties: {
      openingEntryPoint: {
        type: 'object',
        properties: {
          location: { type: 'string' },
          setupSummary: { type: 'string' },
          initialNodeIds: { type: 'array', items: { type: 'string' } },
        },
        required: ['location', 'setupSummary', 'initialNodeIds'],
      },
      nodes: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            nodeId: { type: 'string', description: 'Stable node ID such as N1, N2, N3...' },
            title: { type: 'string' },
            surfaceExpectation: { type: 'string' },
            hiddenTruthFragment: { type: 'string' },
            catalogEntitiesPresent: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  catalogId: { type: 'string' },
                  name: { type: 'string' },
                  behaviorSignal: { type: 'string' },
                },
                required: ['catalogId', 'name', 'behaviorSignal'],
              },
            },
            discoveryChannels: {
              type: 'object',
              properties: {
                npcCues: { type: 'array', items: { type: 'string' } },
                environmentalCues: { type: 'array', items: { type: 'string' } },
                literalHandouts: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      title: { type: 'string' },
                      description: { type: 'string' },
                    },
                    required: ['title', 'description'],
                  },
                },
              },
              required: ['npcCues', 'environmentalCues', 'literalHandouts'],
            },
            connections: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  targetNodeId: { type: 'string' },
                  leadOrTrigger: { type: 'string' },
                },
                required: ['targetNodeId', 'leadOrTrigger'],
              },
            },
          },
          required: [
            'nodeId',
            'title',
            'surfaceExpectation',
            'hiddenTruthFragment',
            'catalogEntitiesPresent',
            'discoveryChannels',
            'connections',
          ],
        },
      },
      convergenceAndReveal: {
        type: 'object',
        properties: {
          triggerCondition: { type: 'string' },
          revelationSynthesis: { type: 'string' },
          decisiveChoices: { type: 'array', items: { type: 'string' } },
        },
        required: ['triggerCondition', 'revelationSynthesis', 'decisiveChoices'],
      },
    },
    required: ['openingEntryPoint', 'nodes', 'convergenceAndReveal'],
  };

  return {
    passNumber: 4,
    mode: params.mode,
    systemInstruction,
    userPrompt,
    schema,
    summaryNote: 'Locked Passes 1–3 bundled to fracture the linear plot into mechanics-free non-linear story nodes.',
  };
}

export async function runPass4Generation(params: {
  job: FullJobState;
  mode: 'generate' | 'reroll';
}): Promise<OrchestratorOutcome<Pass4Result>> {
  const promptPackage = buildPass4PromptPackage(params);
  if (!isGeminiProviderEnabled()) {
    return { kind: 'handoff', promptPackage };
  }

  const data = await generateStructuredPass<Pass4Result>({
    systemInstruction: promptPackage.systemInstruction,
    userPrompt: promptPackage.userPrompt,
    schema: promptPackage.schema,
    thinkingLevel: 'medium',
  });
  return { kind: 'completed', data };
}

export function buildPass5PromptPackage(params: {
  job: FullJobState;
  mode: 'generate' | 'reroll';
}): PassPromptPackage {
  const { archetypesWhitePaper, baseKitStorytellingBrief } = loadEncounterStrategyDocs();
  const compactIndexText = formatPass5CompactPromptIndex();

  const systemInstruction = `You are the Pass 5 Agent: Scene Classification & Engine Match.
Your sole job is to classify EVERY locked Pass 4 Story Node using the Master Encounter Archetypes taxonomy and assign each node STRICTLY to either "Vanilla Foundry 5e" OR "Agro Base Kit".
- CRITICAL SEPARATION RULE: Vanilla Foundry 5e and Agro Base Kit are INCOMPATIBLE inside the same scene. NEVER mix them in one scene. Every scene must use ONLY tags from its assigned engine:
  - If assignedEngine is "Vanilla Foundry 5e": pick 1-3 tags starting with "f5e:" ONLY.
  - If assignedEngine is "Agro Base Kit": pick 1-4 tags starting with "recipe:", "powerup:", or "me:" ONLY (prefer high-level "recipe:" bundles + 1-2 relevant powerups/micro-elements).
- Aim for a compelling mix of both engines across the adventure where it serves pacing (typically 1-3 real-time Agro Base Kit scenes for spatial exploration, stealth, chases, timed defenses, or dramatic interactive set-pieces, framed cleanly by Vanilla Foundry 5e chapters for roleplay, inquiry, reveals, and tactical 5e combat).
- Do NOT write full technical scene specifications yet (Pass 6 loads full recipes on demand for your approved tags).
${GLOBAL_GUARDRAILS}`;

  const userPrompt = `${params.mode === 'reroll' ? 'RE-ROLL MODE: Re-evaluate engine assignments and archetype classifications with a fresh pacing strategy.' : 'Classify every Pass 4 node and assign its engine + exact compact tags.'}

LOCKED PASS 4 STORY NODES:
${JSON.stringify(params.job.pass4.result, null, 2)}

=== PASS 5 ENCOUNTER ARCHETYPES WHITE PAPER ===
${archetypesWhitePaper}

=== AGRO BASE KIT STORYTELLING BRIEF ===
${baseKitStorytellingBrief}

${compactIndexText}`;

  const schema = {
    type: 'object',
    properties: {
      sceneRoutingManifest: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            nodeId: { type: 'string' },
            title: { type: 'string' },
            encounterArchetype: { type: 'string' },
            assignedEngine: {
              type: 'string',
              enum: ['Vanilla Foundry 5e', 'Agro Base Kit'],
            },
            routingRationale: { type: 'string' },
            selectedTags: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  tagId: { type: 'string' },
                  label: { type: 'string' },
                  category: {
                    type: 'string',
                    enum: ['recipe', 'powerup', 'micro-element', 'foundry5e'],
                  },
                },
                required: ['tagId', 'label', 'category'],
              },
            },
          },
          required: ['nodeId', 'title', 'encounterArchetype', 'assignedEngine', 'routingRationale', 'selectedTags'],
        },
      },
      handoffAndChapterFlow: {
        type: 'string',
        description: 'Clear chapter transition map confirming zero overlap between 5e scenes and Base Kit presentations.',
      },
    },
    required: ['sceneRoutingManifest', 'handoffAndChapterFlow'],
  };

  return {
    passNumber: 5,
    mode: params.mode,
    systemInstruction,
    userPrompt,
    schema,
    summaryNote: 'Locked Pass 4 nodes + Encounter Archetypes White Paper + Base Kit Storytelling Brief + compact 5e & Field Matrix indexes bundled.',
  };
}

export async function runPass5Generation(params: {
  job: FullJobState;
  mode: 'generate' | 'reroll';
}): Promise<OrchestratorOutcome<Pass5Result>> {
  const promptPackage = buildPass5PromptPackage(params);
  if (!isGeminiProviderEnabled()) {
    return { kind: 'handoff', promptPackage };
  }

  const raw = await generateStructuredPass<Pass5Result>({
    systemInstruction: promptPackage.systemInstruction,
    userPrompt: promptPackage.userPrompt,
    schema: promptPackage.schema,
    thinkingLevel: 'medium',
  });

  const validated = validateAndNormalizeRoutingManifest(raw.sceneRoutingManifest ?? []);
  return {
    kind: 'completed',
    data: {
      sceneRoutingManifest: validated.normalized,
      handoffAndChapterFlow: raw.handoffAndChapterFlow || '',
    },
  };
}

export function buildPass6PromptPackage(params: {
  job: FullJobState;
  mode: 'generate' | 'reroll';
}): { loadedRecipeRefs: string[]; promptPackage: PassPromptPackage } {
  const p5 = params.job.pass5.result;
  if (!p5) throw new Error('Pass 5 routing manifest is missing.');

  const { loadedRefs, docsText } = loadOnDemandPass6Docs(p5.sceneRoutingManifest);
  const { baseKitStorytellingBrief } = loadEncounterStrategyDocs();

  const systemInstruction = `You are the Pass 6 Agent: Technical Scene Spec.
Your sole job is to translate every locked Pass 5 scene assignment and approved tag into concrete, story-level mechanical and presentation specifications—WITHOUT writing programming code.
- STRICT ON-DEMAND RECIPE RULE: Use ONLY the full recipes and feature docs loaded below for each scene's approved tags. Do not invent unsupported Base Kit systems or mix engines.
- STRICT ENGINE SEPARATION:
  - For "Vanilla Foundry 5e" scenes: populate "foundry5eSpec" thoroughly and set "baseKitSpec" to null.
  - For "Agro Base Kit" scenes: populate "baseKitSpec" with ALL FIVE required story-level inputs from the Agro Base Kit Storytelling Brief and set "foundry5eSpec" to null.
- Always define concrete Entry State and Exit Handoff State so 5e scenes and Base Kit scenes pass clues, items, alarms, and NPC dispositions cleanly without ever overlapping.
${GLOBAL_GUARDRAILS}`;

  const userPrompt = `${params.mode === 'reroll' ? 'RE-ROLL MODE: Write a fresh set of concrete scene specifications honoring every locked Pass 5 engine & tag assignment.' : 'Write complete technical scene specifications for every locked Pass 5 scene.'}

LOCKED PASS 2 CATALOG ENTITIES & DEEPER TRUTH:
${JSON.stringify({ entities: params.job.pass2.result?.catalogEntitiesAndMotives, deeperTruth: params.job.pass2.result?.deeperTruthSummary }, null, 2)}

LOCKED PASS 3 OPENING PREMISE:
${JSON.stringify(params.job.pass3.selectedOpening, null, 2)}

LOCKED PASS 4 STORY NODES:
${JSON.stringify(params.job.pass4.result, null, 2)}

LOCKED PASS 5 SCENE ROUTING MANIFEST:
${JSON.stringify(p5, null, 2)}

=== AGRO BASE KIT STORYTELLING BRIEF ===
${baseKitStorytellingBrief}

=== ON-DEMAND LOADED FULL TECHNICAL RECIPES & FEATURE DOCS (APPROVED TAGS ONLY) ===
${docsText}`;

  const schema = {
    type: 'object',
    properties: {
      sceneSpecs: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            nodeId: { type: 'string' },
            title: { type: 'string' },
            assignedEngine: { type: 'string', enum: ['Vanilla Foundry 5e', 'Agro Base Kit'] },
            appliedTags: { type: 'array', items: { type: 'string' } },
            entryState: { type: 'string' },
            exitHandoffState: { type: 'string' },
            foundry5eSpec: {
              type: ['object', 'null'],
              properties: {
                readAloud: { type: 'string' },
                situation: { type: 'string' },
                dialogueAndInquiryBeats: { type: 'array', items: { type: 'string' } },
                skillChecksAndHazards: { type: 'array', items: { type: 'string' } },
                handoutDelivery: { type: 'array', items: { type: 'string' } },
                tacticalCombatSetup: { type: ['string', 'null'] },
                outcomes: {
                  type: 'object',
                  properties: {
                    success: { type: 'string' },
                    failure: { type: 'string' },
                  },
                  required: ['success', 'failure'],
                },
              },
              required: [
                'readAloud',
                'situation',
                'dialogueAndInquiryBeats',
                'skillChecksAndHazards',
                'handoutDelivery',
                'tacticalCombatSetup',
                'outcomes',
              ],
            },
            baseKitSpec: {
              type: ['object', 'null'],
              properties: {
                sceneRoleAndRevealFragment: { type: 'string' },
                connectedAreasAndEnvCues: {
                  type: 'object',
                  properties: {
                    areas: { type: 'array', items: { type: 'string' } },
                    atmosphereAndAudioVfx: { type: 'string' },
                    silentVisualCues: { type: 'array', items: { type: 'string' } },
                  },
                  required: ['areas', 'atmosphereAndAudioVfx', 'silentVisualCues'],
                },
                catalogNpcsAndPhysicalRoles: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      name: { type: 'string' },
                      loreFit: { type: 'string' },
                      realtimePattern: { type: 'string' },
                    },
                    required: ['name', 'loreFit', 'realtimePattern'],
                  },
                },
                objectivesHandoutsAndHiddenDiscovery: {
                  type: 'object',
                  properties: {
                    primaryGoal: { type: 'string' },
                    handouts: { type: 'array', items: { type: 'string' } },
                    flankingOrSecretDiscovery: { type: 'string' },
                  },
                  required: ['primaryGoal', 'handouts', 'flankingOrSecretDiscovery'],
                },
                outcomesBackTo5e: {
                  type: 'object',
                  properties: {
                    cleanSuccess: { type: 'string' },
                    messySuccess: { type: 'string' },
                    caughtOrRetreat: { type: 'string' },
                  },
                  required: ['cleanSuccess', 'messySuccess', 'caughtOrRetreat'],
                },
              },
              required: [
                'sceneRoleAndRevealFragment',
                'connectedAreasAndEnvCues',
                'catalogNpcsAndPhysicalRoles',
                'objectivesHandoutsAndHiddenDiscovery',
                'outcomesBackTo5e',
              ],
            },
          },
          required: ['nodeId', 'title', 'assignedEngine', 'appliedTags', 'entryState', 'exitHandoffState'],
        },
      },
    },
    required: ['sceneSpecs'],
  };

  return {
    loadedRecipeRefs: loadedRefs,
    promptPackage: {
      passNumber: 6,
      mode: params.mode,
      systemInstruction,
      userPrompt,
      schema,
      summaryNote: `${loadedRefs.length} approved full Field Matrix YAML & 5e feature docs loaded on demand for Pass 6.`,
    },
  };
}

export async function runPass6Generation(params: {
  job: FullJobState;
  mode: 'generate' | 'reroll';
}): Promise<{ loadedRecipeRefs: string[]; outcome: OrchestratorOutcome<Pass6Result> }> {
  const { loadedRecipeRefs, promptPackage } = buildPass6PromptPackage(params);
  if (!isGeminiProviderEnabled()) {
    return { loadedRecipeRefs, outcome: { kind: 'handoff', promptPackage } };
  }

  const p5 = params.job.pass5.result!;
  const raw = await generateStructuredPass<Pass6Result>({
    systemInstruction: promptPackage.systemInstruction,
    userPrompt: promptPackage.userPrompt,
    schema: promptPackage.schema,
    thinkingLevel: 'medium',
  });

  const cleanSpecs = (raw.sceneSpecs ?? []).map((spec) => {
    const manifestEntry = p5.sceneRoutingManifest.find((m) => m.nodeId === spec.nodeId);
    const engine = manifestEntry?.assignedEngine ?? spec.assignedEngine;
    return {
      ...spec,
      assignedEngine: engine,
      foundry5eSpec: engine === 'Vanilla Foundry 5e' ? spec.foundry5eSpec ?? null : null,
      baseKitSpec: engine === 'Agro Base Kit' ? spec.baseKitSpec ?? null : null,
    };
  });

  return {
    loadedRecipeRefs,
    outcome: { kind: 'completed', data: { sceneSpecs: cleanSpecs } },
  };
}
