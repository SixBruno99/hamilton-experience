---
name: project-architecture
description: Use when adding features, refactoring folders, managing car catalog data, state, or cross-feature interactions.
---

# Project architecture

## Dependency direction

`app` composes `features` and shared providers.
`features` may depend on `entities` and `shared`.
`entities` should not depend on `features`.
`shared` must remain domain-agnostic.
Avoid circular dependencies.

## Adding a car

1. Add a typed `CarDefinition` in `src/entities/car/catalog.ts`.
2. Put the asset under `public/models/`.
3. Set a unique stable `id`, display name, season, team, driver, asset path, and optional presentation settings.
4. Keep uncertain metadata clearly marked; do not invent specifications.
5. Verify that the catalog selection and model loading work.

## Facade pattern

Use a feature hook/facade when it provides a meaningful interface between UI and implementation. Examples:
- `useShowroomFacade`: selected car, selection actions, showroom mode.
- `useCarCatalog`: read-only catalog queries.

Do not wrap every function in a facade. Keep simple local state local. Keep the store focused on cross-component state.

## Zustand

- Define store types explicitly.
- Prefer selectors that subscribe to only the required state.
- Keep derived values derived; do not store duplicate state.
- Do not put Three.js objects, refs, or loaded scene graphs in Zustand.
- Do not update the store on every animation frame.

## Code organization

- Feature-specific components stay inside their feature.
- Generic UI primitives belong in `shared/ui`.
- Domain data belongs in `entities`.
- Avoid `utils.ts` dumping grounds; use descriptive modules.
