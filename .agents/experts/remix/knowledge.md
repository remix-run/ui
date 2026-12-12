# Remix expert knowledge

This adapter uses the `@remix-run/component` 1.4 runtime. Check the version in `packages/remix/package.json` and the lockfile. The installed runtime's README, declarations and `src/runtime/` are the references for the APIs below.

## 1. Remix components

- A component takes a `Handle` and returns a render function. Setup runs once per mount. Keep local state in setup variables and call `handle.update()` after changing them. Read changing `handle.props` in render or inside a callback when it runs.
- `handle.update()` schedules a render and returns a promise. A call during render throws. Use `handle.queueTask()` for work that needs a committed tree, such as registering a shortcut or measuring the DOM. The server does not run these tasks.
- `handle.signal` ends with the component. Use it to cancel async work and release subscriptions, timers and nested roots. Check it after an await when the work can outlive the component.
- Host JSX uses `class`, `mix` and DOM event mixins such as `on("click", fn)`. Mixins compose on the actual host element. They can supply host attributes and lifecycle work. The runtime rejects children and raw HTML returned by mixins.
- `createRoot(container).render(app)` hydrates existing content on its first render. `renderToString` is in `@remix-run/component/server`. The client entry protocol preserves the server handle ID at the entry boundary. Verify nested IDs and node identity when a fixture depends on them.

## 2. The ui-sdk adapter

- Make an instance in setup with `createDialog(handle, options)` or the matching `create*` function. Use the public package subpath for each behavior. The instance follows the owning handle's signal.
- Render the element you need with `mix={dialog.mix.trigger()}`. Use slot presence state to decide which parts to render. Keep the mixin's host stable across updates.
- Use `onPresent` for rendering parts that appear or leave with a popup. Use `onChange` when the render reads other state, or `usePart` from `@ui-sdk/remix/primitive` for a selected slot value. `usePart` runs once in setup. Attach its `mix` and read its `value` in render.
- Core binds events and writes live DOM attributes. An observer for children uses the same slot subscription the mixin uses for host attributes. An attribute comparison alone cannot tell whether text or children changed.
- For controlled values pass the next options to `instance.setOptions`, preserving `instance.id` and callbacks. If options are written in render, a synchronous change callback must not call that handle's `update()` again.
- Node fixtures render actual server HTML through `apps/playground/src/ssr/remix.ts`. The browser records server markup and can wait for a manual hydrate call. Fixture subscriptions and loaders belong in client tasks. For editable content the core owns, server markup needs a trusted static value and client hydration needs to preserve edits.

## 3. Common mistakes to flag

- Reading a changing prop only in setup or recreating a behavior on each render.
- Calling `handle.update()` from render, keeping a subscription after abort, or leaving a queued task to write after disposal.
- Adding a second subscription for the same slot when one subscription can serve both host attributes and descendants.
- Putting behavior, focus management or ARIA implementation into the adapter when core already owns it.
- Using a list position as the identity of an item. A key needs to survive reorder and filtering.
- Rewriting browser-owned text after input, during composition or at hydration.
- Testing only a final attribute when the server markup, focus, a node's identity or a native form value is the contract.

## Review checklist

1. Check setup, prop updates, mount and cleanup.
2. Check keyboard and pointer paths through the real host element.
3. Check controlled and uncontrolled behavior where both are supported.
4. Check server markup, first hydration and pre-hydration edits where they matter.
5. Check the package's emitted types if public names or JSX types changed.
6. Use the shared tests and count gates for the affected behavior.
