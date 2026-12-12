# `@ui-sdk/remix`

Remix adapter for `@ui-sdk/core`. Create a behavior in setup with `handle`, pass callbacks (`onChange`, `onPresent`) to schedule `handle.update()`, read slot state/presence directly on the behavior, and attach mixins from `.mix`.

## Runtime

Use `@remix-run/component` with `jsxImportSource` set to `@remix-run/component`. Version 1.4.0 can retain the first unmounted component through the stack of a shared abort signal. The workspace patch in `patches/remix-component-1.4.0.patch` fixes this for local builds. Installing `@ui-sdk/remix` does not patch your app’s copy of the runtime.

## Dialog

```tsx
import type { Handle } from "@remix-run/component"
import { createDialog } from "@ui-sdk/remix/dialog"

export function DeleteDialog(handle: Handle) {
  let dialog = createDialog(handle, {
    onPresent: () => handle.update(),
  })
  let { trigger, backdrop, content, title, description, close } = dialog.mix

  return () => (
    <>
      <button mix={trigger()}>Delete project</button>

      {dialog.open && (
        <>
          <div class="backdrop" mix={backdrop()} />
          <div class="dialog" mix={content()}>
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
import type { Handle } from "@remix-run/component"
import { createTabs } from "@ui-sdk/remix/tabs"

export function SettingsTabs(handle: Handle) {
  let tabs = createTabs(handle, {
    defaultValue: "account",
    onPresent: () => handle.update(),
  })
  let { root, list, tab, panel } = tabs.mix

  return () => (
    <div mix={root()}>
      <div mix={list()} aria-label="Settings">
        <button mix={tab("account")}>Account</button>
        <button mix={tab("billing")}>Billing</button>
      </div>

      {tabs.panel("account").present && (
        <div mix={panel("account")}>Account settings</div>
      )}
      {tabs.panel("billing").present && (
        <div mix={panel("billing")}>Billing settings</div>
      )}
    </div>
  )
}
```

## Select

```tsx
import type { Handle } from "@remix-run/component"
import { createSelect } from "@ui-sdk/remix/select"

const plans = [
  { value: "free", label: "Free" },
  { value: "pro", label: "Pro" },
  { value: "enterprise", label: "Enterprise" },
]

export function PlanSelect(handle: Handle) {
  let select = createSelect(handle, {
    defaultValue: "pro",
    items: plans,
    onChange: () => handle.update(),
  })
  let { trigger, value, content, item } = select.mix

  return () => (
    <>
      <button aria-label="Plan" mix={trigger()}>
        <span mix={value()}>{select.value.label}</span>
      </button>

      {select.open && (
        <div class="popup" mix={content()}>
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

## Update a part's children

Call `usePart` in setup. The component renders again when the selected value changes. Its mixin shares the subscription that updates the host's attributes.

```tsx
import type { Handle } from "@remix-run/component"
import { createMenu } from "@ui-sdk/remix/menu"
import { usePart } from "@ui-sdk/remix/primitive"

function MenuItem(
  handle: Handle<{
    menu: ReturnType<typeof createMenu>
    value: string
    label: string
  }>
) {
  const { menu, value } = handle.props
  const item = usePart(
    handle,
    menu,
    "item",
    { value },
    (state) => state.highlighted
  )

  return () => (
    <div mix={item.mix}>
      {item.value ? "→ " : ""}
      {handle.props.label}
    </div>
  )
}
```

## Standalone single-element mixins

Single-slot root primitives (`button`, `input`, `textarea`, `label`, `separator`, `menubar`) also export a standalone mixin:

```tsx
import { css } from "@remix-run/component"
import { button } from "@ui-sdk/remix/button"

export function SaveButton() {
  return () => (
    <button mix={[css({ padding: "8px 16px" }), button({ action: save })]}>
      Save
    </button>
  )
}
```
