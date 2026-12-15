# Remix expert knowledge

Apps and examples install `remix` and use `remix/component` for imports and JSX. The adapter uses the `@remix-run/component` 1.4 runtime. Check the version in `packages/remix/package.json` and the lockfile. The installed runtime's README, declarations and `src/runtime/` are the references for the APIs below.

## 1. Remix components

- A component takes a `Handle` and returns a render function. Setup runs once per mount. Keep local state in setup variables and call `handle.update()` after changing them. Read changing `handle.props` in render or inside a callback when it runs.
- `handle.update()` schedules a render and returns a promise. A call during render throws. Use `handle.queueTask()` for work that needs a committed tree, such as registering a shortcut or measuring the DOM. The server does not run these tasks.
- `handle.signal` ends with the component. Use it to cancel async work and release subscriptions, timers and nested roots. Check it after an await when the work can outlive the component.
- Host JSX uses `class`, `mix` and DOM event mixins such as `on("click", fn)`. Mixins compose on the actual host element. They can supply host attributes and lifecycle work. The runtime rejects children and raw HTML returned by mixins.
- `createRoot(container).render(app)` hydrates existing content on its first render. `renderToString` is in `remix/component/server`. The client entry protocol preserves the server handle ID at the entry boundary. Verify nested IDs and node identity when a fixture depends on them.

## 2. The ui-sdk adapter

- Make an instance in setup with `createDialog(handle, options)` or the matching `create*` function from the component’s package subpath. Every primitive, including single-slot root primitives (`createButton`, `createInput`, `createTextarea`, `createLabel`, `createSeparator`, `createMenubar`), uses a uniform `create*` factory (note `createOTPInput`, uppercase `OTP`). The instance follows the owning scope’s `signal`.
- Call a part method such as `dialog.trigger()` to get a `SlotView` implementing Remix’s `Mixable` (`[toMixin]()`) protocol, with `part.state`, `part.present`, `part.part(...)`, `part.subscribe(...)`, and child methods. Behaviors with a parameterless, non-item `root` slot also implement `Mixable` directly, so `<div mix={tabs}>` and `<button mix={button}>` work without `.root()`. Pass parts and root behaviors directly to `mix` on elements. Keep the mixin’s host stable across updates. Share behaviors across components with Remix’s `handle.context.set(behavior)` and `handle.context.get(Provider)`.
- In render, read `behavior.state` for the behavior, `part.state` for a part, and `part.present` to unmount conditional subtrees (popups, panels, tree groups, form inputs). If a conditional leaf element (such as a clear button or checkmark indicator) is rendered without checking `part.present`, its host mixin automatically sets `hidden` and unbinds while `present` is `false`. Create related parts through their parent, as in `item.indicator()`, Navigation Menu’s `link.icon()`, or `group.item("copy", { label })` (child methods accept value shorthand). For multi-value form submission in Select, Listbox, and Combobox, read `formInput.state.values` and render `<textarea mix={formInput} />` plus one `<input key={key} mix={select.valueInput(key)} />` per value. In File Input, `files.item({ file })` auto-fills `value`.
- Passing `handle` to a `create*` function auto-updates `handle` only on non-live state changes (`!liveOnly`), so high-frequency live changes (`highlighted`, hover, scroll, drag) never re-render the owner. To manage lifetime without auto-updating the owner, pass `{ id: handle.id, signal: handle.signal }` (or `{ signal: handle.signal }`) as the scope. Reads never subscribe.
- For controlled or dynamic options, pass initial options to `create*(handle, options)` in setup and call `behavior.setOptions(patch)` explicitly in render or event handlers. `setOptions` shallow-merges `patch` into the previously applied options, so pass only the keys that changed (pass `undefined` explicitly to clear a previously set optional key).
- For explicit subscriptions (all returning an unsubscribe function `() => void` and cleaning up on abort):
  - `part.subscribe(handle)` or `part.subscribe(handle, "highlighted", "present")` in setup subscribes a component to a part’s state (including live state) and/or presence. Subscribe related parts separately.
  - `behavior.subscribe(handle)` in setup subscribes a component to all behavior changes (including live changes). Use `behavior.instance.subscribe(listener)` for raw imperative callbacks outside render.
- Supply a stable `id` or derive it from the item value, using `itemToValue` for combobox objects. Change the child’s JSX key when its item identity or behavior changes so setup runs again. Read changing display props such as `handle.props.label` in render.
- For changing part props, call `menu.item(value).subscribe(handle)` once in setup. In render, create `const item = menu.item(value, { disabled })`, read `item.state.highlighted`, and pass `mix={item}`. The subscription matches the behavior instance, slot, and stable key. Without a mounted host it uses setup props. If presence depends on changing props, call `menu.subscribe(handle)` in setup and read `present` from a fresh part in render.
- Core binds events and writes live DOM attributes. A child can read a part without mounting it. When mounted, the part shares the mixin’s slot subscription. An attribute comparison alone cannot tell whether text or children changed.
- Public types include `SlotView`, `PrimitiveBehavior`, `PrimitiveFactory`, `LifecycleScope`, `UpdateHandle`, `ToastRegion`, `TokenHost`, and `OverlayHostToastProps`. Options are core’s `<Name>Options` / `OptionsOf<P>`.
- Node fixtures render actual server HTML through `apps/playground/src/ssr/remix.ts`. The browser records server markup and can wait for a manual hydrate call. Fixture subscriptions and loaders belong in client tasks. For editable content the core owns, server markup needs a trusted static value and client hydration needs to preserve edits.

## 3. Common mistakes to flag

- Trying to unwrap a `SlotView` via an extra mixin property instead of passing `mix={part}` directly (`SlotView` implements `Mixable` via `[toMixin]()`).
- Passing an options getter `() => ({ ... })` to `create*` instead of passing plain options and calling `behavior.setOptions(patch)` explicitly, or repeating unchanged setup options on every `setOptions` call.
- Passing `update: false` instead of a non-updating scope `{ id: handle.id, signal: handle.signal }`.
- Calling `.bind(handle)` instead of `.subscribe(handle)`, or calling `.subscribe(...)` inside render instead of setup.
- Reading a changing prop only in setup or recreating a behavior on each render.
- Calling `handle.update()` from render, keeping a subscription after abort, or leaving a queued task to write after disposal.
- Adding a second subscription for the same slot when one subscription can serve both host attributes and descendants.
- Putting behavior, focus management or ARIA implementation into the adapter when core already owns it.
- Using a list position as the identity of an item. A key needs to survive reorder and filtering.
- Rewriting browser-owned text after input, during composition or at hydration.
- Testing only a final attribute when the server markup, focus, a node's identity or a native form value is the contract.

## Review checklist

1. Check setup, `setOptions` / prop updates, mount and cleanup.
2. Check keyboard and pointer paths through the real host element.
3. Check controlled and uncontrolled behavior where both are supported.
4. Check server markup, first hydration and pre-hydration edits where they matter.
5. Check the package's emitted types if public names or JSX types changed.
6. Use the shared tests and count gates for the affected behavior.
