---
name: threejs-r3f
description: Use when implementing 3D scenes, loading GLB assets, cameras, lights, materials, controls, or performance improvements with React Three Fiber and Three.js.
---

# Three.js + React Three Fiber

## Workflow

1. Inspect the existing Canvas and scene composition.
2. Confirm the model path, file format, scale, orientation, and origin.
3. Implement the smallest declarative R3F change.
4. Add loading and error states for asynchronous assets.
5. Check desktop/mobile behavior and performance.

## Guidelines

- Use `Canvas` from `@react-three/fiber`.
- Use Drei helpers when they reduce boilerplate (`OrbitControls`, `useGLTF`, `Environment`, `ContactShadows`, `Bounds`).
- Keep scene components separate from HTML overlays.
- Use `useFrame` for frame-loop updates; mutate refs rather than React state.
- Avoid creating new objects in the frame loop.
- Use `Suspense` around async model/environment loading.
- Do not add a second Canvas to solve a layout problem.
- Use physically based materials and realistic lighting only when supported by the asset.
- Avoid claiming photorealism if the GLB has low-resolution textures or incomplete materials.

## Asset inspection checklist

- Is the model actually a GLB/GLTF?
- Does it contain embedded textures?
- Are materials named and assigned?
- Is the model facing the expected direction?
- Is its scale sensible?
- Are wheels, wings, cockpit and suspension separate meshes if they need interaction?
- Does the license allow the intended public use?

## Performance

- Keep model and texture sizes reasonable.
- Avoid excessive real-time shadows and post-processing until the base scene is stable.
- Prefer compressed assets when the pipeline supports them (Draco/Meshopt/KTX2), but do not add decoder complexity before it is needed.
- Reuse materials and geometries where possible.
