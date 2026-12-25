# Canon Decision: NPC and Token Identity, Classification, and Grouping

```yaml
decision_id: decision-20260809-npc-token-identity-and-grouping
decided: 2026-08-09
operator: david
resolves_conflict_ids: []
affected_ids:
  - faction.severed-valleys.agromancers
  - faction.severed-valleys.silver-stags
  - npc.severed-valleys.barkeep-garrick
  - npc.severed-valleys.echo-knight-leader
  - npc.severed-valleys.echo-knight-soldier
  - npc.severed-valleys.elara-thorne
  - npc.severed-valleys.elias-thorne
  - npc.severed-valleys.innkeeper-vanya
  - npc.severed-valleys.lyra-moonweaver
  - npc.severed-valleys.malakor-flame-horn
  - npc.severed-valleys.malik-vance
  - npc.severed-valleys.nia-okoye
  - npc.severed-valleys.synod-witch-hunter
  - npc.severed-valleys.warden-kaelen-vane
  - npc.severed-valleys.warden-kray
  - creature.severed-valleys.ash-ghost-remnant
  - creature.severed-valleys.blood-sworn-sentinel
affected_claim_ids: []
affected_adventure_outcome_ids: []
```

## Decision

- The token-project list is not a master NPC roster or a source of lore ordering. It records the initial graphic-token effort only.
- Catalog identity and token filenames do not use legacy appearance-order numbers or letter-suffixed entity IDs.
- Different people receive separate stable IDs. Elias Thorne, Malik Vance, and Nia Okoye are three people; Lyra Moonweaver and Malakor Flame-Horn are two people.
- Echo Knight Leader and Echo Knight Soldier are separate gameplay entities, not two images of one NPC.
- The two supplied Synod Witch-Hunter images depict one NPC in two contexts.
- Innkeeper Vanya and Barkeep Garrick are separate NPCs.
- Warden Kaelen Vane and Warden Kharvek Draath are separate NPCs.
- Elara Thorne is Elias Thorne's niece. Lord Thomas and Lady Eleanor remain Elara's parents in the current material.
- The Silver Stags are independent of the Agromancers and were not responsible for the Shattering.
- Blood-Sworn Sentinel and Ash-Ghost Remnant are reusable creature types rather than unique NPC actors.
- Token assets are grouped semantically by lore and gameplay role. Spectral Silver Stag patrol subjects and Agromantic echo subjects are colocated for asset browsing while retaining their distinct faction identities in structured records.

## Reason and intent

Preserve the operator's explicit identity rulings, eliminate the misleading legacy production order, keep reusable monster types separate from individual actors, and make the current token set usable for adventure and battlemap preparation.

## Superseded material

- Legacy numeric and `a`/`b`/`c` token-project identifiers as entity identities or grouping rules.
- Adventure drafts that treat Vanya and Garrick, Kaelen Vane and Warden Kharvek Draath, or separate DFA personnel as one person.
- Adventure drafts that conflate the Silver Stags with the Agromancers or make the Silver Stags responsible for the Shattering.
- Interpretations that treat the two Witch-Hunter images as different people or the two Echo Knight images as one person.

The original source statements remain preserved in their supporting manuscripts and ingestion inventory.

## Required updates

- Assign separate schema-version-2 records to each ruled-distinct NPC.
- Record Elara's family relationships.
- Link the two Witch-Hunter asset records to one NPC.
- Link each Echo Knight asset to its own NPC.
- Use `creature` records for Blood-Sworn Sentinel and Ash-Ghost Remnant.
- Rename current token files after their subjects and place them in semantic lore-group folders.
- Route all affected records and assets through the canon index and source manuscripts.

## Completion

Applied by ingestion batch `ingest-20260809-main-lore-npcs-tokens` on 2026-08-09. The affected entity and asset records remain `draft`; this decision establishes identity and reconciliation rules but does not promote the broader source lore to `canon`. No Git commit was created.
