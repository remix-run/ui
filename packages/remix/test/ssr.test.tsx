import assert from "node:assert/strict"
import { renderToString } from "@remix-run/component/server"
import { css, type Handle } from "@remix-run/component"
import { createFocusRecovery, definePrimitive } from "@ui-sdk/core"
import { createPrimitive, usePart } from "../src/primitive.ts"
import { button } from "../src/button.ts"
import { createSwitch } from "../src/switch.ts"
import { createTabs } from "../src/tabs.ts"
import { createDialog } from "../src/dialog.ts"
import { createSelect } from "../src/select.ts"
import { checkLifecycleHelpersSSR } from "./lifecycle-helpers-ssr"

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

function SearchDemo(handle: Handle<{ defaultValue?: string }>) {
  const search = createPrimitive(handle, searchField, {
    defaultValue: handle.props.defaultValue,
  })
  return () => (
    <>
      <input mix={search.mix.input()} placeholder="Search" />
      {search.clear.present ? (
        <button mix={search.mix.clear()}>Clear</button>
      ) : null}
    </>
  )
}

function TabsDemo(handle: Handle) {
  const tabs = createTabs(handle, { defaultValue: "billing" })
  const billing = usePart(
    handle,
    tabs,
    "tab",
    { value: "billing" },
    (state) => state.selected
  )
  const { root, list, tab, panel } = tabs.mix
  return () => (
    <div mix={root()}>
      <div mix={list()}>
        <button id="my-account-tab" mix={tab("account")}>
          Account
        </button>
        <button
          id="my-billing-tab"
          mix={billing.mix}
          data-current={String(billing.value)}
        >
          Billing
        </button>
      </div>
      <div mix={panel("account")}>Account panel</div>
      <div mix={panel("billing")}>Billing panel</div>
    </div>
  )
}

function SwitchDemo(handle: Handle) {
  const sw = createSwitch(handle, { defaultChecked: true })
  return () => (
    <button mix={sw.mix.root()}>
      <span mix={sw.mix.thumb()} />
    </button>
  )
}

function DialogDemo(handle: Handle) {
  const dialog = createDialog(handle)
  return () => (
    <>
      <button mix={dialog.mix.trigger()}>Open</button>
      {dialog.open ? (
        <div mix={dialog.mix.content()}>
          <h2 mix={dialog.mix.title()}>Confirm</h2>
        </div>
      ) : null}
    </>
  )
}

const plans = [
  { value: "account", label: "Account" },
  { value: "billing", label: "Billing" },
]

function SelectDemo(handle: Handle) {
  const select = createSelect(handle, {
    defaultValue: "billing",
    items: plans,
  })
  const { trigger, value, content, item } = select.mix
  return () => (
    <>
      <button aria-label="Plan" mix={trigger()}>
        <span mix={value()}>{select.value.label}</span>
      </button>
      {select.open ? (
        <div mix={content()}>
          {plans.map((plan) => (
            <div key={plan.value} mix={item(plan.value, { label: plan.label })}>
              {plan.label}
            </div>
          ))}
        </div>
      ) : null}
    </>
  )
}

async function runSsrTests() {
  const emptyHtml = await renderToString(<SearchDemo />)
  assert.match(emptyHtml, /data-slot="search-field-input"/)
  assert.doesNotMatch(emptyHtml, /data-slot="search-field-clear"/)

  const filledHtml = await renderToString(<SearchDemo defaultValue="remix" />)
  assert.match(filledHtml, /value="remix"/)
  assert.match(filledHtml, /data-slot="search-field-clear"/)

  const btnHtml = await renderToString(
    <button mix={[css({ padding: "8px" }), button({ disabled: true })]}>
      Save
    </button>
  )
  assert.match(btnHtml, /data-slot="button"/)
  assert.match(btnHtml, /disabled/)
  assert.match(btnHtml, /class="rmxc-/)

  const tabsHtml = await renderToString(<TabsDemo />)
  assert.match(tabsHtml, /data-slot="tabs-list"/)
  assert.match(tabsHtml, /data-current="true"/)
  assert.match(tabsHtml, /role="tablist"/)
  assert.match(tabsHtml, /id="my-billing-tab"/)
  assert.match(tabsHtml, /aria-selected="true"/)
  assert.match(tabsHtml, /aria-labelledby="my-billing-tab"/)
  assert.match(tabsHtml, /hidden/)

  const switchHtml = await renderToString(<SwitchDemo />)
  assert.match(switchHtml, /role="switch"/)
  assert.match(switchHtml, /aria-checked="true"/)
  assert.match(switchHtml, /data-slot="switch-thumb"/)

  const dialogHtml = await renderToString(<DialogDemo />)
  assert.match(dialogHtml, /data-slot="dialog-trigger"/)
  assert.doesNotMatch(dialogHtml, /data-slot="dialog-content"/)

  const selectHtml = await renderToString(<SelectDemo />)
  assert.match(selectHtml, /Billing/)
  assert.doesNotMatch(selectHtml, /data-slot="select-content"/)

  console.log("PASS: All 6 SSR test suites passed!")
}

await runSsrTests()
await checkLifecycleHelpersSSR()
