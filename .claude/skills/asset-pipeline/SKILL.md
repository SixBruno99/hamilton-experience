---
name: asset-pipeline
description: Use when importing, organizing, optimizing, or replacing 3D models, textures, HDRIs, fonts, or audio assets.
---

# Asset pipeline

## Asset locations

- 3D models: `public/models/`
- textures: `public/textures/`
- audio: `public/sounds/`
- future HDRIs: `public/hdri/`

## Rules

- Keep original downloads outside the app or in a clearly named source archive if needed.
- Use descriptive filenames, not generic `model-final-final.glb`.
- Record source URL, author, license, attribution requirements, and download date in `ASSET_CREDITS.md`.
- Never assume a Sketchfab download is free for commercial use.
- Do not strip watermarks or license metadata.
- Prefer GLB for a single portable model with embedded textures.
- Check file size and texture resolution before committing.
- Keep the original file unchanged; optimize a copy.
- Update the catalog path whenever an asset is renamed.

## Current project note

The starter expects `/models/f1_2026_sf26.glb` because that is the path the project owner currently has. The owner has said the downloaded model represents a 2026 car. Confirm its true identity before naming it SF-25 or publishing historical claims.
