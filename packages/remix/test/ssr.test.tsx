import assert from "node:assert/strict"
import { renderToString } from "@remix-run/component/server"
import { css } from "@remix-run/component"
import { createFocusRecovery, definePrimitive } from "@ui-sdk/core"
import { createMixins } from "../src/primitive.ts"
import * as button from "../src/button.ts"
import * as switchControl from "../src/switch.ts"
import * as tabs from "../src/tabs.ts"
import * as dialog from "../src/dialog.ts"
import * as select from "../src/select.ts"

const searchField = definePrimitive({
  name: "search-field",
  options: { defaultValue: "string" },
  state: (options: { defaultValue?: string }) => ({
    value: options.defaultValue ?? "",
  }),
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

async function runSsrTests() {
  // 1. Custom definePrimitive + Present on server
  const emptyHtml = await renderToString(
    <search.Context>
      <input mix={search.input()} placeholder="Search" />
      <search.Present slot="clear">
        <button mix={search.clear()}>Clear</button>
      </search.Present>
    </search.Context>
  )
  assert.match(emptyHtml, /data-slot="search-field-input"/)
  assert.doesNotMatch(emptyHtml, /data-slot="search-field-clear"/)

  const filledHtml = await renderToString(
    <search.Context defaultValue="remix">
      <input mix={search.input()} placeholder="Search" />
      <search.Present slot="clear">
        <button mix={search.clear()}>Clear</button>
      </search.Present>
    </search.Context>
  )
  assert.match(filledHtml, /value="remix"/)
  assert.match(filledHtml, /data-slot="search-field-clear"/)

  // 2. Standalone button mixin + Remix css() class preservation
  const btnHtml = await renderToString(
    <button mix={[css({ padding: "8px" }), button.root({ disabled: true })]}>
      Save
    </button>
  )
  assert.match(btnHtml, /data-slot="button"/)
  assert.match(btnHtml, /disabled/)
  assert.match(btnHtml, /class="rmxc-/)

  // 3. Tabs SSR with author id aliasing & ARIA wiring
  const tabsHtml = await renderToString(
    <tabs.Context defaultValue="billing">
      <div mix={tabs.root()}>
        <div mix={tabs.list()}>
          <button id="my-account-tab" mix={tabs.tab({ value: "account" })}>
            Account
          </button>
          <button id="my-billing-tab" mix={tabs.tab({ value: "billing" })}>
            Billing
          </button>
        </div>
        <div mix={tabs.panel({ value: "account" })}>Account panel</div>
        <div mix={tabs.panel({ value: "billing" })}>Billing panel</div>
      </div>
    </tabs.Context>
  )
  assert.match(tabsHtml, /data-slot="tabs-list"/)
  assert.match(tabsHtml, /role="tablist"/)
  assert.match(tabsHtml, /id="my-billing-tab"/)
  assert.match(tabsHtml, /aria-selected="true"/)
  assert.match(tabsHtml, /aria-labelledby="my-billing-tab"/)
  assert.match(tabsHtml, /hidden/)

  // 4. Switch SSR with defaultChecked
  const switchHtml = await renderToString(
    <switchControl.Context defaultChecked>
      <button mix={switchControl.root()}>
        <span mix={switchControl.thumb()} />
      </button>
    </switchControl.Context>
  )
  assert.match(switchHtml, /role="switch"/)
  assert.match(switchHtml, /aria-checked="true"/)
  assert.match(switchHtml, /data-slot="switch-thumb"/)

  // 5. Dialog SSR (closed by default, trigger rendered with ARIA)
  const dialogHtml = await renderToString(
    <dialog.Context>
      <button mix={dialog.trigger()}>Open</button>
      <dialog.Present slot="content">
        <div mix={dialog.content()}>
          <h2 mix={dialog.title()}>Confirm</h2>
        </div>
      </dialog.Present>
    </dialog.Context>
  )
  assert.match(dialogHtml, /data-slot="dialog-trigger"/)
  assert.doesNotMatch(dialogHtml, /data-slot="dialog-content"/)

  // 6. Select SSR learns selected label without mounting closed options
  const selectHtml = await renderToString(
    <select.Context defaultValue="billing">
      <button aria-label="Plan" mix={select.trigger()}>
        <span mix={select.value()}>
          <select.State slot="value">{(state) => state.label}</select.State>
        </span>
      </button>
      <select.Present slot="content">
        <div mix={select.content()}>
          <div mix={select.item({ value: "account" })}>Account</div>
          <div mix={select.item({ value: "billing" })}>Billing</div>
        </div>
      </select.Present>
    </select.Context>
  )
  assert.match(selectHtml, /Billing/)
  assert.doesNotMatch(selectHtml, /data-slot="select-content"/)

  console.log("PASS: All 6 SSR test suites passed!")
}

await runSsrTests()
