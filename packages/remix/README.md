# @ui-sdk/remix

Mixin-first [UI SDK](https://ui-sdk.dev) adapter for [Remix](https://remix.run) components (`@remix-run/component`).

## Install

```bash
npm install @ui-sdk/remix @ui-sdk/core @remix-run/component
```

## Usage

### Custom primitives with `createMixins`

Define behavior once in `@ui-sdk/core`, then bind every slot directly to native HTML elements with Remix's `mix` prop:

```tsx
import { createFocusRecovery, definePrimitive } from "@ui-sdk/core"
import { createMixins } from "@ui-sdk/remix/primitive"

const searchField = definePrimitive({
  name: "search-field",
  state: () => ({ value: "" }),
  api: (context) => ({
    set: (value: string) => context.store.set({ value }),
    recovery: createFocusRecovery({ fallback: () => context.element("input") }),
  }),
  slots: (slot) => ({
    input: slot({
      attrs: (state) => ({ value: state.value }),
      on: {
        input: (event, { api }) =>
          api.set((event.target as HTMLInputElement).value),
      },
    }),
    clear: slot({
      present: (state) => state.value !== "",
      attrs: () => ({ type: "button" }),
      press: ({ api }) => api.set(""),
      bind: (el, part) => part.api.recovery.bind(el, part),
    }),
  }),
})

const search = createMixins(searchField)

export function Search() {
  return () => (
    <search.Context>
      <input mix={search.input()} placeholder="Search" />
      <search.Present slot="clear">
        <button mix={search.clear()}>Clear</button>
      </search.Present>
    </search.Context>
  )
}
```

### Built-in primitives

Multi-part primitives export `Context`, one mixin per slot, `Present`, `State`, and `useHandle`:

```tsx
import * as tabs from "@ui-sdk/remix/tabs"

export function SettingsTabs() {
  return () => (
    <tabs.Context defaultValue="account">
      <div mix={tabs.root()}>
        <div mix={tabs.list()} aria-label="Settings">
          <button mix={tabs.tab({ value: "account" })}>Account</button>
          <button mix={tabs.tab({ value: "billing" })}>Billing</button>
        </div>
        <tabs.Present slot="panel" props={{ value: "account" }}>
          <div mix={tabs.panel({ value: "account" })}>Account settings</div>
        </tabs.Present>
        <tabs.Present slot="panel" props={{ value: "billing" }}>
          <div mix={tabs.panel({ value: "billing" })}>Billing settings</div>
        </tabs.Present>
      </div>
    </tabs.Context>
  )
}
```

Single-slot primitives like `button` also work standalone without a `<Context>` wrapper:

```tsx
import * as button from "@ui-sdk/remix/button"

export function SaveButton() {
  return () => (
    <button mix={button.root({ action: () => save() })}>Save</button>
  )
}
```

### Agent Bridge

```ts
import { createAgent } from "@ui-sdk/remix/agent"

const agent = createAgent()
const state = agent.snapshot()
```
