export type PassNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type JobStatus = 'in_progress' | 'exported';

export type AssignedEngine = 'Vanilla Foundry 5e' | 'Agro Base Kit';

export interface WritingStrategyMeta {
  filename: string;
  title: string;
  format: 'md' | 'txt' | 'json' | 'docx';
  summary: string;
  sizeBytes: number;
}

export interface LocationOption {
  id: string;
  title: string;
  locationKind: string;
  status: string;
  summary: string;
  parentLocationId: string | null;
}

export interface Pass1BriefInputs {
  conceptSeed: string;
  genre: string;
  adventureStyle: string;
  locationId: string;
  locationTitle: string;
  partyLevel: string;
  notes: string;
}

export interface SelectedStrategyRef {
  filename: string;
  title: string;
  copiedPath: string;
}

export interface LoreSeedRef {
  id: string;
  title: string;
  recordType: string;
  editorialStatus: string;
  roleInPremise: string;
}

export interface Pass1Result {
  workingTitle: string;
  toneAndStyle: string;
  loreSeedsUsed: LoreSeedRef[];
  corePremise: string;
  stakesAndTension: string;
  adventureGoal: string;
}

export interface Pass1Data {
  status: 'empty' | 'draft' | 'locked';
  lockedAt: string | null;
  selectedStrategies: SelectedStrategyRef[];
  briefInputs: Pass1BriefInputs;
  result: Pass1Result | null;
  previousTitles?: string[];
}

export interface CatalogEntityMotive {
  catalogId: string;
  name: string;
  entityType: string;
  editorialStatus: string;
  canonicalRole: string;
  storyMotive: string;
}

export interface LiteraryArchitecture {
  storyArc: string;
  keyBeats: string[];
  characterDevelopment: string;
  emotionalArc: string;
  concreteStakes: string;
  audienceWantsVsNeeds: string;
}

export interface Pass2Result {
  causalBackstory: string;
  catalogEntitiesAndMotives: CatalogEntityMotive[];
  literaryArchitecture: LiteraryArchitecture;
  linearTrueStory: string;
  deeperTruthSummary: string;
  heroImagePrompt?: string;
  heroImageCaption?: string;
}

export interface Pass2Data {
  status: 'empty' | 'draft' | 'locked';
  lockedAt: string | null;
  loreContextIds: string[];
  result: Pass2Result | null;
}

export interface OpeningCandidate {
  id: string;
  angleType: string;
  surfacePremise: string;
  partyHook: string;
  apparentGoal: string;
  revealAlignment: string;
}

export interface Pass3Data {
  status: 'empty' | 'draft' | 'locked';
  lockedAt: string | null;
  candidates: OpeningCandidate[];
  selectedCandidateId: string | null;
  selectedOpening: OpeningCandidate | null;
}

export interface NodeEntityPresence {
  catalogId: string;
  name: string;
  behaviorSignal: string;
}

export interface LiteralHandout {
  title: string;
  description: string;
}

export interface NodeConnection {
  targetNodeId: string;
  leadOrTrigger: string;
}

export interface StoryNode {
  nodeId: string;
  title: string;
  surfaceExpectation: string;
  hiddenTruthFragment: string;
  catalogEntitiesPresent: NodeEntityPresence[];
  discoveryChannels: {
    npcCues: string[];
    environmentalCues: string[];
    literalHandouts: LiteralHandout[];
  };
  connections: NodeConnection[];
}

export interface Pass4Result {
  openingEntryPoint: {
    location: string;
    setupSummary: string;
    initialNodeIds: string[];
  };
  nodes: StoryNode[];
  convergenceAndReveal: {
    triggerCondition: string;
    revelationSynthesis: string;
    decisiveChoices: string[];
  };
}

export interface Pass4Data {
  status: 'empty' | 'draft' | 'locked';
  lockedAt: string | null;
  result: Pass4Result | null;
}

export interface SelectedTag {
  tagId: string;
  label: string;
  category: 'recipe' | 'powerup' | 'micro-element' | 'foundry5e';
}

export interface CompactTagOption {
  tagId: string;
  label: string;
  technicalName?: string;
  category: 'recipe' | 'powerup' | 'micro-element' | 'foundry5e';
  engine: AssignedEngine;
  summary: string;
}

export interface SceneRoutingItem {
  nodeId: string;
  title: string;
  encounterArchetype: string;
  assignedEngine: AssignedEngine;
  routingRationale: string;
  selectedTags: SelectedTag[];
}

export interface Pass5Result {
  sceneRoutingManifest: SceneRoutingItem[];
  handoffAndChapterFlow: string;
}

export interface Pass5Data {
  status: 'empty' | 'draft' | 'locked';
  lockedAt: string | null;
  result: Pass5Result | null;
}

export interface Foundry5eSceneSpec {
  readAloud: string;
  situation: string;
  dialogueAndInquiryBeats: string[];
  skillChecksAndHazards: string[];
  handoutDelivery: string[];
  tacticalCombatSetup: string | null;
  outcomes: {
    success: string;
    failure: string;
  };
}

export interface BaseKitSceneSpec {
  sceneRoleAndRevealFragment: string;
  connectedAreasAndEnvCues: {
    areas: string[];
    atmosphereAndAudioVfx: string;
    silentVisualCues: string[];
  };
  catalogNpcsAndPhysicalRoles: {
    name: string;
    loreFit: string;
    realtimePattern: string;
  }[];
  objectivesHandoutsAndHiddenDiscovery: {
    primaryGoal: string;
    handouts: string[];
    flankingOrSecretDiscovery: string;
  };
  outcomesBackTo5e: {
    cleanSuccess: string;
    messySuccess: string;
    caughtOrRetreat: string;
  };
}

export interface TechnicalSceneSpec {
  nodeId: string;
  title: string;
  assignedEngine: AssignedEngine;
  appliedTags: string[];
  foundry5eSpec: Foundry5eSceneSpec | null;
  baseKitSpec: BaseKitSceneSpec | null;
  entryState: string;
  exitHandoffState: string;
}

export interface Pass6Result {
  sceneSpecs: TechnicalSceneSpec[];
}

export interface Pass6Data {
  status: 'empty' | 'draft' | 'locked';
  lockedAt: string | null;
  loadedRecipeRefs: string[];
  result: Pass6Result | null;
}

export type AIProviderMode = 'agent-handoff' | 'gemini';

export interface HeroImageMeta {
  filename: string;
  relativePath: string;
  prompt: string;
  caption: string;
  updatedAt: string;
}

export interface PendingAgentHandoff {
  passNumber: 1 | 2 | 3 | 4 | 5 | 6;
  mode: 'generate' | 'reroll' | 'remix';
  requestedAt: string;
  requestFile: string;
  schemaFile: string;
  responseFile: string;
  heroImageFile?: string | null;
  chatCommand: string;
  summaryNote: string;
  lastImportError?: string | null;
}

export interface JobMetadata {
  jobId: string;
  workingTitle: string;
  customTitleLocked?: boolean;
  status: JobStatus;
  currentPass: PassNumber;
  lockedPasses: PassNumber[];
  createdAt: string;
  updatedAt: string;
  exportedAt: string | null;
  exportedFilename: string | null;
  heroImage?: HeroImageMeta | null;
  pendingHandoff?: PendingAgentHandoff | null;
}

export interface FullJobState {
  meta: JobMetadata;
  pass1: Pass1Data;
  pass2: Pass2Data;
  pass3: Pass3Data;
  pass4: Pass4Data;
  pass5: Pass5Data;
  pass6: Pass6Data;
}

export interface Pass7ExportPreview {
  filename: string;
  markdown: string;
}
