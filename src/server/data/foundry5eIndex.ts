import type { CompactTagOption } from '../../shared/types';

export interface Foundry5eFeatureDoc {
  tagId: string;
  label: string;
  summary: string;
  bestUsedFor: string;
  tabletopExecution: string;
  handoffNotes: string;
}

export const FOUNDRY_5E_FEATURES: Foundry5eFeatureDoc[] = [
  {
    tagId: 'f5e:social-inquiry',
    label: 'NPC Dialogue & Social Inquiry',
    summary: 'Deliberate turn-free roleplay with NPC actors, disposition shifts, Persuasion/Insight/Deception checks, and leverage.',
    bestUsedFor: 'Opening premise setup, questioning catalog NPCs, uncovering contradictions, and faction negotiations.',
    tabletopExecution: 'Use Foundry Actor portraits, Token mood framing, and Journal whispers. Structure 2-3 clear NPC stances (surface claim, tell/evasion, break point under proof) with concrete Insight/Persuasion/Intimidation thresholds.',
    handoffNotes: 'Outputs NPC disposition shifts, new location leads, or permissions that carry cleanly into connected 5e or Base Kit scenes.',
  },
  {
    tagId: 'f5e:journal-handout',
    label: 'Foundry Journal Handouts & Clues',
    summary: 'Show-to-players Foundry Journal pages for letters, ledgers, maps, signets, and annotated physical props.',
    bestUsedFor: 'Delivering concrete in-world documents that players examine, compare, and cross-reference.',
    tabletopExecution: 'Prepare structured Journal pages with visible player text and GM-only margin notes explaining how details contradict the Pass 3 opening misunderstanding.',
    handoffNotes: 'Unlocked Journal entries remain in the party inventory/journal across all subsequent scenes.',
  },
  {
    tagId: 'f5e:skill-challenge',
    label: 'Structured 5e Investigation & Skill Challenge',
    summary: 'Turn-based group Investigation, Arcana, History, Medicine, or Survival sequence with progressive clue tiers.',
    bestUsedFor: 'Inspecting crime scenes, decoding arcane anomalies, tracking routes, or piecing together multi-step mysteries.',
    tabletopExecution: 'Define 3-tier discovery ladders (automatic observation, moderate DC 12-14 insight, high DC 16+ hidden implication) so the party never hits a dead-end failed roll.',
    handoffNotes: 'Records discovered truth fragments and any time/attention cost (e.g., tighter patrols in a later Base Kit scene).',
  },
  {
    tagId: 'f5e:moral-dilemma',
    label: 'Ethical Standoff & Faction Dilemma',
    summary: 'High-stakes social or political standoff where drawing weapons causes immediate escalation and choices shift world flags.',
    bestUsedFor: 'Sanctuary standoffs, whistle-blower protection, faction ultimatums, and climactic truth reveals.',
    tabletopExecution: 'Present two or more incompatible loyalties anchored in locked catalog NPCs, with explicit reputation and world-state consequences for each stance.',
    handoffNotes: 'Updates Faction Reputation and World State Flags cleanly for campaign continuity.',
  },
  {
    tagId: 'f5e:tactical-combat',
    label: 'Full Tactical 5e Combat Encounter',
    summary: 'Standard Foundry 5e Combat Tracker encounter with initiative, stat blocks, cover, lighting, and spell templates.',
    bestUsedFor: 'Climactic confrontations, tactical ambushes, monster showdowns, or fallout after an infiltration goes loud.',
    tabletopExecution: 'Use Foundry Combat Tracker strictly inside this Vanilla 5e scene (never mixed with Base Kit). Include enemy roster grounded in catalog entities, terrain/environmental twist, morale/retreat conditions, and non-TPK stakes.',
    handoffNotes: 'Combat resolution transitions cleanly to aftermath roleplay or next node leads.',
  },
  {
    tagId: 'f5e:hazard-saves',
    label: 'Turn-Based Environmental Hazard & Doom Clock',
    summary: 'Escalating round-by-round anomaly requiring group saving throws, skill actions, and visible clock pressure.',
    bestUsedFor: 'Arcane instability, structural collapse, failing machinery, or cursed ground where the environment is the primary threat.',
    tabletopExecution: 'Track a visible 4-to-6-segment Doom Clock in Foundry. Each round triggers a clear environmental shift and saving throw while players spend Actions on targeted skill checks to stabilize the source.',
    handoffNotes: 'Clock outcome determines whether the location stabilizes, collapses, or forces retreat.',
  },
  {
    tagId: 'f5e:dynamic-lighting-exploration',
    label: 'Foundry Walls, Lighting & Measured Exploration',
    summary: 'Deliberate room-by-room exploration on a Foundry map using walls, secret doors, and token vision cones.',
    bestUsedFor: 'Small-scale atmospheric rooms, eerie shrines, or tight quarters where slow tension beats real-time speed.',
    tabletopExecution: 'Configure Foundry vision/darkvision boundaries, locked doors, and GM-revealed secrets tied to passive Perception or deliberate room inspection.',
    handoffNotes: 'Ideal prelude or aftermath chapter bookending a larger real-time Base Kit multi-wing sequence.',
  },
  {
    tagId: 'f5e:ambient-audio-reveal',
    label: 'Staged Revelation & Ambient Audio Cue',
    summary: 'Foundry Playlist transitions, localized soundscapes, and dramatic scene framing for major narrative revelations.',
    bestUsedFor: 'Convergence reveals, dramatic confessions, omen manifestations, or chapter transitions.',
    tabletopExecution: 'Pair a short sensory Read-Aloud with a Foundry Playlist shift and token/tile reveal that reframes every earlier clue from Pass 3 and Pass 4.',
    handoffNotes: 'Sets final confrontation or epilogue framing cleanly.',
  },
];

export function getFoundry5eCompactTags(): CompactTagOption[] {
  return FOUNDRY_5E_FEATURES.map((f) => ({
    tagId: f.tagId,
    label: f.label,
    category: 'foundry5e',
    engine: 'Vanilla Foundry 5e',
    summary: f.summary,
  }));
}

export function getFoundry5eFeatureDoc(tagId: string): Foundry5eFeatureDoc | undefined {
  return FOUNDRY_5E_FEATURES.find((f) => f.tagId === tagId);
}
