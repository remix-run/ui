# `@ui-sdk/remix`

Remix adapter for `@ui-sdk/core`. Create a behavior in setup with `handle`, pass each part directly to an element’s `mix` prop, and read state or presence from `behavior.state`, `part.state`, and `part.present`. Passing `handle` updates the owner on non-live state changes only, so high-frequency live updates like highlight, hover, scroll, or drag never re-render it.

## Runtime

Install Remix and the adapter together.

```bash
npm install remix @ui-sdk/remix @ui-sdk/core
```

Set `jsxImportSource` to `remix/component` in your TypeScript config.

## Dialog

```tsx
import type { Handle } from "remix/component"
import { createDialog } from "@ui-sdk/remix/dialog"

export function DeleteDialog(handle: Handle) {
  const dialog = createDialog(handle)
  const { trigger, backdrop, title, description, close } = dialog
  const content = dialog.content()

  return () => (
    <>
      <button mix={trigger()}>Delete project</button>

      {content.present && (
        <>
          <div class="backdrop" mix={backdrop()} />
          <div class="dialog" mix={content}>
            <h2 mix={title()}>Delete project?</h2>
            <p mix={description()}>This cannot be undone.</p>
            <button mix={close()}>Cancel</button>
          </div>
        </>
      )}
    </>
  )
}
```

## Tabs

```tsx
import type { Handle } from "remix/component"
import { createTabs } from "@ui-sdk/remix/tabs"

export function SettingsTabs(handle: Handle) {
  const tabs = createTabs(handle, {
    defaultValue: "account",
  })
  const { root, list, tab, panel } = tabs
  const account = panel("account")
  const billing = panel("billing")

  return () => (
    <div mix={root()}>
      <div mix={list()} aria-label="Settings">
        <button mix={tab("account")}>Account</button>
        <button mix={tab("billing")}>Billing</button>
      </div>

      {account.present && <div mix={account}>Account settings</div>}
      {billing.present && <div mix={billing}>Billing settings</div>}
    </div>
  )
}
```

## Select

```tsx
import type { Handle } from "remix/component"
import { createSelect } from "@ui-sdk/remix/select"

const plans = [
  { value: "free", label: "Free" },
  { value: "pro", label: "Pro" },
  { value: "enterprise", label: "Enterprise" },
]

export function PlanSelect(handle: Handle) {
  const select = createSelect(handle, {
    defaultValue: "pro",
    items: plans,
  })
  const { trigger, item } = select
  const content = select.content()
  const value = select.value()

  return () => (
    <>
      <button aria-label="Plan" mix={trigger()}>
        <span mix={value}>{value.state.label}</span>
      </button>

      {content.present && (
        <div class="popup" mix={content}>
          {plans.map((plan) => (
            <div key={plan.value} mix={item(plan.value, { label: plan.label })}>
              {plan.label}
            </div>
          ))}
        </div>
      )}
    </>
  )
}
```

## Controlled state

Pass initial options to the `create*` function in setup, then call `behavior.setOptions(patch)` in render or in event handlers when controlled or dynamic options change. `setOptions` shallow-merges `patch` into the previously applied options, so you only pass the keys that changed.

```tsx
let open = false
const dialog = createDialog(handle, {
  open,
  onOpenChange(next) {
    open = next
    handle.update()
  },
})
const content = dialog.content()

return () => {
  dialog.setOptions({ open })
  return (
    <>
      <button mix={dialog.trigger()}>Open</button>
      {content.present && <div mix={content}>Dialog body</div>}
    </>
  )
}
```

Read `dialog.state.open` for the requested open state. Use `content.present` to render the content through its exit animation.

## Uniform `create*` API

Every primitive, including single-slot root primitives (`createButton`, `createInput`, `createTextarea`, `createLabel`, `createSeparator`, `createMenubar`), uses the same `create*` factory and `.root()`.

```tsx
import { css, type Handle } from "remix/component"
import { createButton } from "@ui-sdk/remix/button"

export function SaveButton(handle: Handle) {
  const button = createButton(handle, { action: save })
  return () => (
    <button mix={[css({ padding: "8px 16px" }), button.root()]}>Save</button>
  )
}
```

## Custom primitives

Define your primitive with `definePrimitive` from `@ui-sdk/core`. Pass it to `bindPrimitive` once at module scope. Each component calls the returned function in setup.

```tsx
import type { Handle } from "remix/component"
import { bindPrimitive } from "@ui-sdk/remix/primitive"
import { searchField } from "./search-field"

const createSearchField = bindPrimitive(searchField)

function Search(handle: Handle) {
  const search = createSearchField(handle)
  return () => <input aria-label="Search" mix={search.input()} />
}
```

For built-in primitives, use the setup function from the component’s package entry, such as `createMenu` from `@ui-sdk/remix/menu`. It includes the optional parts listed in the primitive’s types.

Call `behavior.part("state")` for a slot named `state`, since `behavior.state` holds the behavior’s state. Use the original slot name, including any hyphens.

To run a callback when the behavior changes, call `behavior.subscribe(listener, { signal: handle.signal })` in setup. It returns an unsubscribe function, cleans up automatically when the signal aborts, and skips notifications after abort or during teardown.

```tsx
behavior.subscribe(
  (liveOnly) => {
    if (!liveOnly) {
      callback()
    }
  },
  { signal: handle.signal }
)
```

Call `row.part("badge")` to pass the row’s props to a badge that declares `from: "row"`. JSX nesting alone can’t pass those props. Explicit child props win. Built-in child methods also support value shorthand, so `group.item("copy", { label })` works identically to `menu.item("copy", { label })`.

Create a part once in setup if its state, presence, or a child needs its generated ID before the element mounts. If you recreate the part in render, pass a stable `id`. For parts that generate an `id`, the string shorthand `menu.item("copy")` uses `"copy"` as the ID.

## Update a part’s children

Call `part.subscribe(handle)` once in a child’s setup to update the child when its part’s state (including live state such as `highlighted`) or presence changes. The subscription cleans up automatically when `handle.signal` aborts.

```tsx
import type { Handle } from "remix/component"
import type { createMenu } from "@ui-sdk/remix/menu"

function MenuItem(
  handle: Handle<{
    menu: ReturnType<typeof createMenu>
    value: string
    label: string
  }>
) {
  const { menu, value } = handle.props
  const item = menu.item(value)
  item.subscribe(handle)

  return () => (
    <div mix={item}>
      {item.state.highlighted ? "→ " : ""}
      {handle.props.label}
    </div>
  )
}
```

Subscribe related parts separately. Reading a field doesn’t add a subscription.

Use `key={value}` on `<MenuItem>` when each value identifies one item. Read `handle.props.label` in render so the label can change without replacing the item. Change the key when the menu or item identity changes so Remix runs setup again.

### When item props change

Subscribe once in setup. Pass changing props in render. For example, if the item can become disabled, add `disabled?: boolean` to the child’s props and use this setup and render function.

```tsx
const { menu, value } = handle.props
menu.item(value).subscribe(handle)

return () => {
  const { disabled, label } = handle.props
  const item = menu.item(value, { disabled })
  return (
    <div mix={item}>
      {item.state.highlighted ? "→ " : ""}
      {label}
    </div>
  )
}
```

The first `menu.item` call subscribes the child to the item. The second supplies the current `disabled` flag for the same menu and value. Only `.subscribe(handle)` subscribes the child. Read app props from `handle.props` and menu state from the item you pass to `mix`.

While the element is unmounted, the subscription uses the props from setup. If changing props determine whether the part is present, subscribe to the whole behavior with `menu.subscribe(handle)` in setup instead. Create the part with the current props in render and check its `present` field.

If several items share a value, pass a distinct `id` to `menu.item({ id, value })` and use that ID as the key. For object values in a combobox, use `itemToValue` to derive a stable string ID.

To update the child only when specific fields change, pass field names: `menu.item(value).subscribe(handle, "highlighted", "present")`.

For every menu change, call `menu.subscribe(handle)` once in setup to subscribe to the entire behavior.

To manage a behavior’s lifetime without auto-updating its owner component, pass `{ id: handle.id, signal: handle.signal }` as the scope instead of `handle`. If the parent still shows or hides a popup, call `content.subscribe(handle, "present")` once in setup and check `content.present` in render.
