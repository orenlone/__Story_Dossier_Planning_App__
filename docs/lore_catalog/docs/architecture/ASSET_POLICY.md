# Asset Policy

## Storage

```text
assets/portraits/   Character and creature portraits
assets/tokens/      Token-ready artwork
assets/maps/        Maps and spatial source images
assets/handouts/    Player-facing and GM reference images/documents
assets/icons/       Reusable icons and small interface art
assets/audio/       Music, ambience, sound effects, and voiceover
assets/video/       Video and animation media
assets/source-art/  Editable masters and production-source files
```

Keep delivery assets separate from editable masters when both exist. Link them
through the asset catalog.

## Binary files

PNG, JPG/JPEG, WebP, GIF, PSD, Krita, TIFF, audio, and video files are binary
assets. Git can version them, but it cannot produce useful line-by-line diffs.

Large map, audio, video, and source-art folders use Git LFS. Small web-ready
portraits, tokens, handouts, and icons remain ordinary Git objects by default.
An unusually large file in those folders should be evaluated and explicitly
tracked with LFS before commit.

## Provenance

Every published or canonical asset record should identify:

- creator or source;
- acquisition or creation date when known;
- license or ownership note;
- source file and derived files;
- transformations performed;
- allowed future transformations;
- linked content IDs; and
- publication restrictions.

Unknown provenance is a visible issue, not an empty field to be guessed.

## Preservation

- Do not overwrite source art with an optimized derivative.
- Do not delete an uploaded icon merely because one record stops using it.
- Do not rename binary files without updating asset records and references.
- Hash originals during intake.
- Record crops, conversions, transparency work, and generated variants.
- Never treat an exported Foundry path as the only copy of an asset.
