import type { FullJobState, Pass7ExportPreview } from '../../shared/types';

function slugifyTitle(title: string): string {
  const cleaned = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 64);
  return cleaned || 'untitled_adventure';
}

function formatDateYmd(iso?: string | null): string {
  const d = iso ? new Date(iso) : new Date();
  const yyyy = d.getUTCFullYear();
  const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(d.getUTCDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export function compileDossierMarkdown(job: FullJobState): Pass7ExportPreview {
  const title =
    (job.meta.customTitleLocked
      ? job.meta.workingTitle
      : job.pass1.result?.workingTitle || job.meta.workingTitle) || 'Untitled Adventure';
  const dateStamp = formatDateYmd(job.meta.exportedAt || job.meta.updatedAt);
  const filename = `${dateStamp}_${slugifyTitle(title)}_Dossier.md`;

  const lines: string[] = [];

  lines.push(`# ${title}`);
  lines.push('');
  if (job.meta.heroImage) {
    lines.push(`![${title}](../${job.meta.heroImage.relativePath})`);
    if (job.meta.heroImage.caption) {
      lines.push(`*${job.meta.heroImage.caption}*`);
    }
    lines.push('');
  }
  lines.push('## Metadata & Session Record');
  lines.push(`- **Job ID:** \`${job.meta.jobId}\``);
  lines.push(`- **Date Compiled:** ${dateStamp}`);
  lines.push(
    `- **Selected Writing Strategies:** ${
      job.pass1.selectedStrategies.length > 0
        ? job.pass1.selectedStrategies.map((s) => `${s.title} (\`${s.filename}\`)`).join('; ')
        : 'None'
    }`
  );

  const brief = job.pass1.briefInputs;
  lines.push('- **Pass 1 Brief Inputs:**');
  if (brief.conceptSeed) lines.push(`  - **Concept Seed:** ${brief.conceptSeed}`);
  if (brief.genre) lines.push(`  - **Genre:** ${brief.genre}`);
  if (brief.adventureStyle) lines.push(`  - **Adventure Style:** ${brief.adventureStyle}`);
  if (brief.locationTitle || brief.locationId) {
    lines.push(`  - **Severed Valleys Location:** ${brief.locationTitle || brief.locationId}`);
  }
  if (brief.partyLevel) lines.push(`  - **Target Party Level:** ${brief.partyLevel}`);
  if (brief.notes) lines.push(`  - **Extra Preferences:** ${brief.notes}`);
  lines.push('');
  lines.push('---');
  lines.push('');

  // Section 1 — Pass 1
  lines.push('## Section 1 — Lore-Seeded Premise (Pass 1)');
  if (job.pass1.result) {
    const p1 = job.pass1.result;
    lines.push(`- **Working Title:** ${p1.workingTitle}`);
    lines.push(`- **Tone & Style:** ${p1.toneAndStyle}`);
    lines.push('');
    lines.push('### Core Premise');
    lines.push(p1.corePremise);
    lines.push('');
    lines.push('### Stakes & Dramatic Tension');
    lines.push(p1.stakesAndTension);
    lines.push('');
    lines.push('### 5e Adventure Goal');
    lines.push(p1.adventureGoal);
    lines.push('');
    lines.push('### Lore Seeds Used');
    for (const seed of p1.loreSeedsUsed) {
      lines.push(
        `- **${seed.title}** (\`${seed.id}\` | ${seed.recordType} | ${seed.editorialStatus}): ${seed.roleInPremise}`
      );
    }
  } else {
    lines.push('_Pass 1 not yet completed._');
  }
  lines.push('');
  lines.push('---');
  lines.push('');

  // Section 2 — Pass 2
  lines.push('## Section 2 — The Hidden True Story (Pass 2)');
  if (job.pass2.result) {
    const p2 = job.pass2.result;
    lines.push('### Causal Backstory');
    lines.push(p2.causalBackstory);
    lines.push('');
    lines.push('### World Catalog Entities & Motives');
    for (const entity of p2.catalogEntitiesAndMotives) {
      lines.push(
        `- **${entity.name}** (\`${entity.catalogId}\` | ${entity.entityType} | ${entity.editorialStatus})`
      );
      lines.push(`  - *Canonical Role:* ${entity.canonicalRole}`);
      lines.push(`  - *Story Motive:* ${entity.storyMotive}`);
    }
    lines.push('');
    lines.push('### Literary & Emotional Architecture');
    lines.push(`- **Story Arc:** ${p2.literaryArchitecture.storyArc}`);
    lines.push(`- **Character Development:** ${p2.literaryArchitecture.characterDevelopment}`);
    lines.push(`- **Emotional Arc:** ${p2.literaryArchitecture.emotionalArc}`);
    lines.push(`- **Concrete Stakes:** ${p2.literaryArchitecture.concreteStakes}`);
    lines.push(`- **Audience Wants vs. Needs:** ${p2.literaryArchitecture.audienceWantsVsNeeds}`);
    lines.push('- **Key Dramatic Beats:**');
    for (const beat of p2.literaryArchitecture.keyBeats) {
      lines.push(`  - ${beat}`);
    }
    lines.push('');
    lines.push('### The Linear True Story');
    lines.push(p2.linearTrueStory);
    lines.push('');
    lines.push('### Deeper Truth Summary');
    lines.push(p2.deeperTruthSummary);
  } else {
    lines.push('_Pass 2 not yet completed._');
  }
  lines.push('');
  lines.push('---');
  lines.push('');

  // Section 3 — Pass 3
  lines.push('## Section 3 — The Flawed Opening Premise (Pass 3)');
  if (job.pass3.selectedOpening) {
    const op = job.pass3.selectedOpening;
    lines.push(`- **Distortion Type / Angle:** ${op.angleType}`);
    lines.push('');
    lines.push('### Surface Premise');
    lines.push(op.surfacePremise);
    lines.push('');
    lines.push('### Party Hook');
    lines.push(op.partyHook);
    lines.push('');
    lines.push('### Apparent Goal');
    lines.push(op.apparentGoal);
    lines.push('');
    lines.push('### Reveal Alignment');
    lines.push(op.revealAlignment);
  } else {
    lines.push('_Pass 3 not yet completed._');
  }
  lines.push('');
  lines.push('---');
  lines.push('');

  // Section 4 — Pass 4
  lines.push('## Section 4 — Non-Linear Adventure Web (Pass 4)');
  if (job.pass4.result) {
    const p4 = job.pass4.result;
    lines.push('### Opening Entry Point');
    lines.push(`- **Starting Location:** ${p4.openingEntryPoint.location}`);
    lines.push(`- **Setup:** ${p4.openingEntryPoint.setupSummary}`);
    lines.push(`- **Initial Leads:** ${p4.openingEntryPoint.initialNodeIds.join(', ')}`);
    lines.push('');
    lines.push('### Connected Story Nodes');
    for (const node of p4.nodes) {
      lines.push('');
      lines.push(`#### ${node.nodeId} — ${node.title}`);
      lines.push(`- **Surface Expectation:** ${node.surfaceExpectation}`);
      lines.push(`- **Hidden Truth Fragment:** ${node.hiddenTruthFragment}`);
      lines.push('- **Catalog Entities Present:**');
      for (const ent of node.catalogEntitiesPresent) {
        lines.push(`  - **${ent.name}** (\`${ent.catalogId}\`): ${ent.behaviorSignal}`);
      }
      lines.push('- **NPC Cues:**');
      for (const cue of node.discoveryChannels.npcCues) {
        lines.push(`  - ${cue}`);
      }
      lines.push('- **Environmental Cues:**');
      for (const env of node.discoveryChannels.environmentalCues) {
        lines.push(`  - ${env}`);
      }
      lines.push('- **Literal Handouts:**');
      for (const handout of node.discoveryChannels.literalHandouts) {
        lines.push(`  - **${handout.title}:** ${handout.description}`);
      }
      lines.push('- **Connections & Leads:**');
      for (const conn of node.connections) {
        lines.push(`  - \`${conn.targetNodeId}\`: ${conn.leadOrTrigger}`);
      }
    }
    lines.push('');
    lines.push('### Convergence & Reveal Trigger');
    lines.push(`- **Trigger Condition:** ${p4.convergenceAndReveal.triggerCondition}`);
    lines.push(`- **Revelation Synthesis:** ${p4.convergenceAndReveal.revelationSynthesis}`);
    lines.push('- **Decisive Party Choices:**');
    for (const choice of p4.convergenceAndReveal.decisiveChoices) {
      lines.push(`  - ${choice}`);
    }
  } else {
    lines.push('_Pass 4 not yet completed._');
  }
  lines.push('');
  lines.push('---');
  lines.push('');

  // Section 5 — Pass 5
  lines.push('## Section 5 — Engine Routing & Handoff Map (Pass 5)');
  if (job.pass5.result) {
    const p5 = job.pass5.result;
    lines.push('');
    lines.push('| Node | Title | Archetype | Assigned Engine | Selected Tags |');
    lines.push('|---|---|---|---|---|');
    for (const item of p5.sceneRoutingManifest) {
      const tagStr = item.selectedTags.map((t) => `\`${t.tagId}\``).join(', ');
      lines.push(
        `| ${item.nodeId} | ${item.title} | ${item.encounterArchetype} | **${item.assignedEngine}** | ${tagStr} |`
      );
    }
    lines.push('');
    lines.push('### Routing Rationales');
    for (const item of p5.sceneRoutingManifest) {
      lines.push(`- **${item.nodeId} (${item.title}) — ${item.assignedEngine}:** ${item.routingRationale}`);
    }
    lines.push('');
    lines.push('### Handoff & Chapter Flow Summary');
    lines.push(p5.handoffAndChapterFlow);
  } else {
    lines.push('_Pass 5 not yet completed._');
  }
  lines.push('');
  lines.push('---');
  lines.push('');

  // Section 6 — Pass 6
  lines.push('## Section 6 — Technical Scene Specifications (Pass 6)');
  if (job.pass6.result) {
    if (job.pass6.loadedRecipeRefs.length > 0) {
      lines.push('### On-Demand Recipes & Docs Loaded');
      for (const ref of job.pass6.loadedRecipeRefs) {
        lines.push(`- \`${ref}\``);
      }
      lines.push('');
    }

    for (const spec of job.pass6.result.sceneSpecs) {
      lines.push(`### ${spec.nodeId} — ${spec.title} (${spec.assignedEngine})`);
      lines.push(`- **Applied Tags:** ${spec.appliedTags.map((t) => `\`${t}\``).join(', ')}`);
      lines.push(`- **Entry State:** ${spec.entryState}`);
      lines.push(`- **Exit Handoff State:** ${spec.exitHandoffState}`);
      lines.push('');

      if (spec.assignedEngine === 'Vanilla Foundry 5e' && spec.foundry5eSpec) {
        const f5 = spec.foundry5eSpec;
        lines.push('#### Read-Aloud');
        lines.push(`> ${f5.readAloud}`);
        lines.push('');
        lines.push('#### The Situation');
        lines.push(f5.situation);
        lines.push('');
        lines.push('#### Dialogue & Inquiry Beats');
        for (const b of f5.dialogueAndInquiryBeats) lines.push(`- ${b}`);
        lines.push('');
        lines.push('#### Skill Checks & Hazards');
        for (const h of f5.skillChecksAndHazards) lines.push(`- ${h}`);
        lines.push('');
        lines.push('#### Handout Delivery');
        for (const d of f5.handoutDelivery) lines.push(`- ${d}`);
        if (f5.tacticalCombatSetup) {
          lines.push('');
          lines.push('#### Tactical 5e Combat Setup');
          lines.push(f5.tacticalCombatSetup);
        }
        lines.push('');
        lines.push('#### Outcomes');
        lines.push(`- **Success:** ${f5.outcomes.success}`);
        lines.push(`- **Failure / Escalation:** ${f5.outcomes.failure}`);
      } else if (spec.assignedEngine === 'Agro Base Kit' && spec.baseKitSpec) {
        const bk = spec.baseKitSpec;
        lines.push('#### 1. Scene Role & Reveal Fragment');
        lines.push(bk.sceneRoleAndRevealFragment);
        lines.push('');
        lines.push('#### 2. Connected Areas & Environmental Cues');
        lines.push(`- **Connected Areas:** ${bk.connectedAreasAndEnvCues.areas.join(' · ')}`);
        lines.push(`- **Atmosphere & Audio/VFX:** ${bk.connectedAreasAndEnvCues.atmosphereAndAudioVfx}`);
        lines.push('- **Silent Visual Cues:**');
        for (const cue of bk.connectedAreasAndEnvCues.silentVisualCues) lines.push(`  - ${cue}`);
        lines.push('');
        lines.push('#### 3. World Catalog NPCs & Physical Roles');
        for (const npc of bk.catalogNpcsAndPhysicalRoles) {
          lines.push(`- **${npc.name}** — *Lore Fit:* ${npc.loreFit} | *Real-Time Pattern:* ${npc.realtimePattern}`);
        }
        lines.push('');
        lines.push('#### 4. Objectives, Handouts & Hidden Discovery');
        lines.push(`- **Primary Goal:** ${bk.objectivesHandoutsAndHiddenDiscovery.primaryGoal}`);
        lines.push('- **Discoverable Handouts:**');
        for (const h of bk.objectivesHandoutsAndHiddenDiscovery.handouts) lines.push(`  - ${h}`);
        lines.push(
          `- **Optional Flanking / Secret Door Discovery:** ${bk.objectivesHandoutsAndHiddenDiscovery.flankingOrSecretDiscovery}`
        );
        lines.push('');
        lines.push('#### 5. Outcomes Back to 5e');
        lines.push(`- **Clean Success:** ${bk.outcomesBackTo5e.cleanSuccess}`);
        lines.push(`- **Messy Success:** ${bk.outcomesBackTo5e.messySuccess}`);
        lines.push(`- **Caught / Retreat:** ${bk.outcomesBackTo5e.caughtOrRetreat}`);
      }
      lines.push('');
    }
  } else {
    lines.push('_Pass 6 not yet completed._');
  }

  return {
    filename,
    markdown: `${lines.join('\n').trim()}\n`,
  };
}
