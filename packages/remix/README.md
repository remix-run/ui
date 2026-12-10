# `@ui-sdk/remix`

Remix adapter for `@ui-sdk/core`. Create a behavior in setup with `handle`, pass callbacks (`onChange`, `onPresent`) to schedule `handle.update()`, read slot state/presence directly on the behavior, and attach mixins from `.mix`.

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

## Child component subscriptions & item lookup

```tsx
function MenuItem(handle: Handle<{ menu: Menu; value: string; label: string }>) {
  let { menu, value } = handle.props
  let item = menu.item(value)

  menu.on(handle, {
    highlight({ previous, current }) {
      if (previous === value || current === value) handle.update()
    },
  })

  return () => (
    <div mix={menu.mix.item(value)}>
      {item.highlighted ? "→ " : ""}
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
