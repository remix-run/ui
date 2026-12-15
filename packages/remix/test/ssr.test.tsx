import assert from "node:assert/strict"
import { getEventListeners } from "node:events"
import { renderToString } from "remix/component/server"
import { css, toMixin, type Handle } from "remix/component"
import {
  createFocusRecovery,
  createPreference,
  definePrimitive,
  type PrimitiveInstance,
} from "@ui-sdk/core"
import { tabs as tabsPrimitive } from "@ui-sdk/core/tabs"
import { tabsIndicator, tabsItemIcons } from "@ui-sdk/core/renderer"
import { bindPrimitive } from "../src/primitive.ts"
import { createInput } from "../src/input.ts"
import { createTextarea } from "../src/textarea.ts"
import { createButton } from "../src/button.ts"
import { createSwitch } from "../src/switch.ts"
import { createTabs } from "../src/tabs.ts"
import { createDialog } from "../src/dialog.ts"
import { createAccordion } from "../src/accordion.ts"
import { createDateInput } from "../src/date-input.ts"
import { createDatePicker } from "../src/date-picker.ts"
import { createCalendar } from "../src/calendar.ts"
import { createSlider } from "../src/slider.ts"
import { createCommand } from "../src/command.ts"
import { createCombobox } from "../src/combobox.ts"
import { createMenu } from "../src/menu.ts"
import { createNavigationMenu } from "../src/navigation-menu.ts"
import { createPopover } from "../src/popover.ts"
import { createProgress } from "../src/progress.ts"
import { createRadioGroup } from "../src/radio.ts"
import { createRating } from "../src/rating.ts"
import { createSegmentedControl } from "../src/segmented-control.ts"
import { createSelect } from "../src/select.ts"
import { createToastRegion } from "../src/toast.ts"
import { bindTokens, createTokenInput } from "../src/token-input.ts"
import { createOTPInput } from "../src/otp-input.ts"
import { createFileInput } from "../src/file-input.ts"
import { createCheckbox, createCheckboxGroup } from "../src/checkbox.ts"
import { createField } from "../src/field.ts"
import { createMenubar } from "../src/menubar.ts"
import { createToggle, createToggleGroup } from "../src/toggle.ts"
import { createToolbar } from "../src/toolbar.ts"
import { createTriggerMenu, textFieldAdapter } from "../src/trigger-menu.ts"
import { Preferences } from "../src/preferences.tsx"
import { OverlayHost } from "../src/overlays.ts"
import { checkPrimitiveContract } from "./primitive-contract"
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
      state: (state) => ({
        name: "Search",
        length: state.value.length,
        type: "text",
      }),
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
const createSearchField = bindPrimitive(searchField)

function SearchDemo(handle: Handle<{ defaultValue?: string }>) {
  const search = createSearchField(handle, {
    defaultValue: handle.props.defaultValue,
  })
  return () => {
    const clear = search.clear()
    return (
      <>
        <input mix={search.input()} placeholder="Search" />
        {clear.present ? <button mix={clear}>Clear</button> : null}
      </>
    )
  }
}

function TabsDemo(handle: Handle) {
  const tabs = createTabs(handle, { defaultValue: "billing" })
  const billing = tabs.tab("billing")
  const { root, list, tab, panel } = tabs
  return () => (
    <div mix={root()}>
      <div mix={list()}>
        <button id="my-account-tab" mix={tab("account")}>
          Account
        </button>
        <button
          id="my-billing-tab"
          mix={billing}
          data-current={String(billing.state.selected)}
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
    <button mix={sw}>
      <span mix={sw.thumb()} />
    </button>
  )
}

function DialogDemo(handle: Handle) {
  const dialog = createDialog(handle)
  const content = dialog.content()
  return () => (
    <>
      <button mix={dialog.trigger()}>Open</button>
      {content.present ? (
        <div mix={content}>
          <h2 mix={dialog.title()}>Confirm</h2>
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
  const { trigger, value, item } = select
  const content = select.content()
  return () => {
    const label = value()
    return (
      <>
        <button aria-label="Plan" mix={trigger()}>
          <span mix={label}>{label.state.label}</span>
        </button>
        {content.present ? (
          <div mix={content}>
            {plans.map((plan) => (
              <div
                key={plan.value}
                mix={item(plan.value, { label: plan.label })}
              >
                {plan.label}
              </div>
            ))}
          </div>
        ) : null}
      </>
    )
  }
}

function RelatedParts(handle: Handle) {
  const people = [{ id: 1 }, { id: 2 }]
  const select = createSelect(handle, {
    defaultValue: people[1],
    itemToValue: (person: { id: number }) => String(person.id),
  })
  const menu = createMenu(handle)
  return () => {
    const checked = menu.checkboxItem("checked", { defaultChecked: true })
    const mark = checked.indicator()
    return (
      <>
        {people.map((person) => {
          const item = select.item({ value: person })
          const indicator = item.indicator()
          assert.equal(indicator.present, person.id === 2)
          assert.equal("selected" in indicator, false)
          assert.equal(indicator.state.selected, indicator.present)
          assert.equal(item.indicator({ keepMounted: true }).present, true)
          return (
            <div key={person.id} mix={item}>
              {indicator.present && (
                <span mix={indicator}>Selected {person.id}</span>
              )}
            </div>
          )
        })}
        <div mix={checked}>
          {mark.present && <span mix={mark}>Checked</span>}
        </div>
      </>
    )
  }
}

const reservedSlots = definePrimitive({
  name: "reserved",
  options: { update: "string" },
  state: (options: { update: string }) => ({
    count: 1,
    update: options.update,
  }),
  api: () => ({ label: "test" }),
  slots: (slot) => ({
    state: slot({}),
    api: slot({}),
    instance: slot({}),
    "set-options": slot({}),
    setOptions: slot({}),
    subscribe: slot({}),
    part: slot({}),
    then: slot({}),
    constructor: slot<{ key: string }>({ props: { key: "string" } }),
    child: slot<{ key?: string }, { key?: string }>({
      props: { key: { kind: "string", from: "constructor", required: true } },
      state: (_, { props }) => ({ key: props.key }),
    }),
  }),
})
const createReservedSlots = bindPrimitive(reservedSlots)

const reservedNames = [
  "state",
  "api",
  "instance",
  "set-options",
  "setOptions",
  "subscribe",
  "part",
  "then",
] as const

function Reserved(handle: Handle) {
  const example = createReservedSlots(handle, { update: "save" })
  assert.equal(example.state.update, "save")
  assert.equal(typeof example.setOptions, "function")
  example.setOptions({ update: "next" })
  const stop = example.subscribe(handle)
  assert.equal(typeof stop, "function")
  stop()
  assert.equal(example.state.count, 1)
  assert.equal(example.api.label, "test")
  assert.equal(typeof example.instance.part, "function")
  const { part } = example
  const parent = part("part")
  assert.throws(() => parent.part("child"), /inside constructor/)
  assert.equal(part("constructor", { key: "ok" }).part("child").state.key, "ok")
  return () => (
    <section mix={parent}>
      {reservedNames.map((name) => (
        <span key={name} mix={parent.part(name)} />
      ))}
    </section>
  )
}

const identities = definePrimitive({
  name: "identities",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({
    item: slot<{ value: boolean }>({ props: { id: "id", value: "key" } }),
    copy: slot<{ token?: string }, { snapshot: { token?: string } }>({
      props: { token: "id" },
      state: (_, { props }) => ({ snapshot: { ...props } }),
    }),
    row: slot<{ name?: string }, { token?: string; identity: string }>({
      props: { name: "id", id: "id" },
      present: (_, { key }) => !!key,
      state: (_, { key, props }) => ({ token: props.id, identity: key }),
      attrs: (_, { props }) => ({ "data-token": props.id }),
    }),
    entry: slot<{ record?: unknown; token?: string }>({
      props: {
        record: { kind: "key", from: "source.record" },
        token: { kind: "id", from: "row.name" },
      },
    }),
    caption: slot<{ code?: string; token?: string }>({
      props: {
        code: { kind: "string", from: "entry.value" },
        token: { kind: "string", from: "entry" },
      },
    }),
    source: slot<{ record: unknown }>({ props: { record: "value" } }),
    marker: slot<{ page?: number; index?: number; channel?: string }>({
      props: { id: "id", page: "number", index: "number", channel: "string" },
      attrs: (_, { key }) => ({ "data-marker": key }),
    }),
    cell: slot<{ value?: string }>({
      props: { id: "id", value: { kind: "string", from: "row.name" } },
      attrs: (_, { key, props }) => ({
        "data-cell": key,
        "data-row": props.value,
      }),
    }),
    label: slot<{ token?: string }>({
      props: { token: { kind: "string", from: "row.id" } },
    }),
  }),
})
const createIdentities = bindPrimitive(identities)

function Identities(handle: Handle) {
  const list = createIdentities(handle)
  const options = Object.freeze({})
  const copy = list.copy()
  const snapshot = copy.state.snapshot
  assert.ok(snapshot.token)
  assert.equal("type" in copy, false)
  assert.equal("args" in copy, false)
  assert.deepEqual(snapshot, { token: copy[toMixin]().args[1].token })
  const falseItem = list.item({ value: false })
  falseItem.subscribe(handle)
  assert.equal(falseItem[toMixin]().args[1].id, "false")
  const row = list.row(options)
  const label = row.part("label")
  assert.ok(row.state.token)
  assert.equal(label[toMixin]().args[1].token, row.state.token)
  const other = list.row()
  assert.ok(other.present)
  assert.ok(other.state.token)
  assert.equal(other.state.identity, other.state.token)
  const fresh = list.row()
  assert.ok(fresh.state.identity)
  assert.equal(fresh.state.identity, fresh.state.token)
  assert.notEqual(row.state.token, other.state.token)
  assert.equal(
    row.part("entry")[toMixin]().args[1].token,
    row[toMixin]().args[1].name
  )
  const entry = list.entry()
  const caption = entry.part("caption")
  assert.ok(caption[toMixin]().args[1].token)
  assert.equal(caption[toMixin]().args[1].token, entry[toMixin]().args[1].token)
  const source = list.source({ record: { id: "x" } })
  assert.equal(source.part("entry")[toMixin]().args[1].id, "x")
  assert.equal(
    source.part("entry").part("caption")[toMixin]().args[1].code,
    "x"
  )
  assert.equal(
    source.part("entry", { id: "override" })[toMixin]().args[1].id,
    "override"
  )
  assert.equal(list.entry({ record: 0 })[toMixin]().args[1].id, "0")
  return () => (
    <>
      <div mix={row}>{row.state.token}</div>
      <div mix={other}>{other.state.token}</div>
      <div mix={list.row(options)} />
      <span mix={row.part("cell")} />
      <span mix={row.part("cell")} />
      {[{ page: 1 }, { index: 0 }, { channel: "hue" }].map((props) => (
        <>
          <span mix={list.marker(props)} />
          <span mix={list.marker(props)} />
        </>
      ))}
    </>
  )
}

const rows = definePrimitive({
  name: "rows",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({
    row: slot<{ code: string }>({ props: { code: "string" } }),
    cell: slot<{ column: number }>({ props: { column: "number" } }),
    badge: slot<{ code?: string; index?: number }, { code?: string }>({
      props: {
        code: { kind: "string", from: "row", required: true },
        index: { kind: "number", from: "cell.column" },
      },
      state: (_, { props }) => ({ code: props.code }),
      attrs: (_, { props }) => ({
        "data-code": props.code,
        "data-index": props.index?.toString(),
      }),
    }),
  }),
})
const createRows = bindPrimitive(rows)

function Rows(handle: Handle) {
  const table = createRows(handle)
  const row = table.row({ code: "abc" })
  const cell = row.part("cell", { column: 0 })
  const badge = cell.part("badge")
  assert.throws(() => table.badge(), /inside row/)
  assert.equal(table.badge({ code: "explicit" }).state.code, "explicit")
  assert.equal(row.part("badge", { code: "" }).state.code, "")
  return () => (
    <div mix={row}>
      <div mix={cell}>
        <span mix={badge}>{badge.state.code}</span>
      </div>
    </div>
  )
}

function FieldsDemo(handle: Handle) {
  const textField = createInput(
    { id: handle.id, signal: handle.signal },
    { defaultValue: "hello" }
  )
  const noteField = createTextarea(
    { id: handle.id, signal: handle.signal },
    { defaultValue: "hello" }
  )
  return () => (
    <>
      <input mix={textField.root({ required: true })} />
      <textarea mix={noteField.root({ required: true })} />
    </>
  )
}

function ButtonDemo(handle: Handle) {
  const saveButton = createButton(handle, { disabled: true })
  return () => <button mix={[css({ padding: "8px" }), saveButton]}>Save</button>
}

async function runSsrTests() {
  const ids = await renderToString(<Identities />)
  const tokens = [...ids.matchAll(/data-token="([^"]+)"/g)].map(
    (match) => match[1]
  )
  assert.equal(new Set(tokens).size, 3)
  assert.ok(ids.includes(`>${tokens[0]}</div>`))
  assert.ok(ids.includes(`>${tokens[1]}</div>`))
  const cells = [...ids.matchAll(/data-cell="([^"]+)" data-row="([^"]+)"/g)]
  assert.equal(cells.length, 2)
  assert.notEqual(cells[0][1], cells[1][1])
  assert.equal(cells[0][2], cells[1][2])
  const markers = [...ids.matchAll(/data-marker="([^"]+)"/g)]
  assert.equal(new Set(markers.map((match) => match[1])).size, 6)
  const reserved = await renderToString(<Reserved />)
  for (const name of reservedNames) {
    assert.ok(reserved.includes(`<span data-slot="reserved-${name}"`))
  }
  const html = await renderToString(<Rows />)
  assert.match(html, /data-code="abc"/)
  assert.match(html, /data-index="0"/)
  assert.match(html, />abc<\/span>/)
  const emptyHtml = await renderToString(<SearchDemo />)
  assert.match(emptyHtml, /data-slot="search-field-input"/)
  assert.doesNotMatch(emptyHtml, /data-slot="search-field-clear"/)

  const filledHtml = await renderToString(<SearchDemo defaultValue="remix" />)
  assert.match(filledHtml, /value="remix"/)
  assert.match(filledHtml, /data-slot="search-field-clear"/)

  const inlineController = new AbortController()
  const inlineScope = { signal: inlineController.signal }
  const inlineEmpty = createSearchField(inlineScope)
  const inlineEmptyHtml = await renderToString(
    <>
      <input mix={inlineEmpty.input()} />
      <button mix={inlineEmpty.clear()}>Clear</button>
    </>
  )
  assert.match(inlineEmptyHtml, /<button[^>]*hidden/)
  const inlineFilled = createSearchField(inlineScope, { defaultValue: "remix" })
  const inlineFilledHtml = await renderToString(
    <>
      <input mix={inlineFilled.input()} />
      <button mix={inlineFilled.clear()}>Clear</button>
    </>
  )
  assert.doesNotMatch(inlineFilledHtml, /<button[^>]*hidden/)
  inlineController.abort()

  const fields = await renderToString(<FieldsDemo />)
  assert.equal(fields.match(/data-filled/g)?.length, 2)
  assert.equal(fields.match(/data-required/g)?.length, 2)

  const btnHtml = await renderToString(<ButtonDemo />)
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

  const related = await renderToString(<RelatedParts />)
  assert.match(related, /data-slot="select-item-indicator"/)
  assert.match(related, /Selected 2/)
  assert.doesNotMatch(related, /Selected 1/)
  assert.match(related, /data-slot="menu-item-indicator"/)

  const progressController = new AbortController()
  const progress = createProgress(
    { signal: progressController.signal },
    { value: 25 }
  )
  const styled = await renderToString(
    <div style={"--example: 'a;b'; color: red"} mix={progress.root()} />
  )
  progressController.abort()
  assert.match(styled, /--progress-value:\s*25%/)
  assert.match(styled, /a;b.*color: red/)

  const controller = new AbortController()
  const scope = { signal: controller.signal }
  const customForm = definePrimitive({
    name: "custom-form",
    state: () => ({ multiple: true }),
    api: () => ({ internal: { serialized: ["raw"] } }),
    slots: (slot) => ({
      "form-input": slot<{}, { values: string[] }>({
        state: () => ({ values: ["visible"] }),
      }),
    }),
  })
  const createCustomForm = bindPrimitive(customForm)
  const form = createCustomForm(scope)
  assert.equal("values" in form.formInput(), false)
  assert.deepEqual(form.formInput().state.values, ["visible"])
  assert.equal(getEventListeners(scope.signal, "abort").length, 1)
  const picker = createDatePicker(scope, { mode: "range" })
  assert.equal(picker.input()[toMixin]().args[1].id, "start")
  assert.equal(picker.hiddenInput({ end: true })[toMixin]().args[1].id, "end")
  assert.equal(
    picker.input({ end: true, id: "custom" })[toMixin]().args[1].id,
    "custom"
  )
  const date = createDateInput(scope)
  const [segment] = date.root().state.segments
  assert.equal(date.segment({ segment })[toMixin]().args[1].id, segment.key)
  const calendar = createCalendar(scope, {
    defaultMonth: "2026-10",
    months: 2,
  })
  assert.equal(calendar.weekday({ index: 2 })[toMixin]().args[1].id, "2")
  const october = calendar.grid()
  const november = calendar.grid({ offset: 1 })
  assert.equal(october.state.month, "2026-10")
  assert.equal(november.state.month, "2026-11")
  assert.equal(october.day({ value: "2026-11-01" }).state.outside, true)
  assert.equal(november.day({ value: "2026-11-01" }).state.outside, false)
  assert.equal(
    november.weekday({ index: 1 }).state.weekday,
    november.state.weekdays[1]
  )
  assert.notEqual(
    october.week({ index: 0 })[toMixin]().args[1].id,
    november.week({ index: 0 })[toMixin]().args[1].id
  )
  assert.equal(november.weekdays()[toMixin]().args[1].id, "1")
  const slider = createSlider(scope, { defaultValue: [25, 50] })
  assert.equal(slider.thumb({ index: 1 }).state.thumbValue, 50)
  assert.equal(slider.thumb({ index: 1 }).input()[toMixin]().args[1].index, 1)
  const command = createCommand(scope)
  const page = command.page("settings")
  const theme = page.group({ id: "colors" }).item({ value: "theme" })
  assert.equal(theme[toMixin]().args[1].inPage, "settings")
  assert.equal(theme[toMixin]().args[1].group, "colors")
  const cities = createCombobox(scope, { defaultValue: "Denver" })
  const group = cities.group()
  const label = group.label()
  assert.ok(group[toMixin]().args[1].id)
  assert.equal(label[toMixin]().args[1].group, group[toMixin]().args[1].id)
  const city = cities.group({ id: "usa" }).item({ value: "Denver" })
  assert.equal(city[toMixin]().args[1].group, "usa")
  assert.equal(city.indicator().present, true)
  assert.equal(city.indicator, cities.item("Boston").indicator)
  assert.equal(city.indicator().present, city.part("item-indicator").present)
  assert.equal("open" in cities, false)
  assert.equal("present" in cities.content, false)
  assert.equal(cities.state.open, false)
  const createSections = bindPrimitive(
    definePrimitive({
      name: "sections",
      state: () => ({}),
      api: () => ({}),
      slots: (slot) => ({
        group: slot({ props: { id: "id" } }),
        item: slot<{ value: string; group?: string }>({
          props: {
            id: "id",
            value: "string",
            group: { kind: "string", from: "group.id" },
          },
        }),
        "item-indicator": slot<{ item?: string }>({
          props: { item: { kind: "string", from: "item.value" } },
        }),
        thumb: slot<{ index: number }>({ props: { index: "number" } }),
        "thumb-input": slot<{ index?: number }>({
          props: { index: { kind: "number", from: "thumb" } },
        }),
        chip: slot<{ value: string }>({ props: { value: "string" } }),
        "chip-remove": slot<{ value?: string }>({
          props: { value: { kind: "string", from: "chip" } },
        }),
        grid: slot<{ offset?: number }>({ props: { offset: "number" } }),
        week: slot({}),
        "group-label": slot<{ group: string }>({ props: { group: "string" } }),
        input: slot<{ end?: boolean }>({ props: { end: "boolean" } }),
        "radio-group": slot<{ name: string }>({ props: { name: "string" } }),
        segment: slot<{ segment: { key: string } }>({
          props: { segment: "value" },
        }),
        day: slot<{ offset?: number; value: string }>({
          props: { offset: { kind: "number", from: "grid" }, value: "string" },
        }),
        itemIcon: slot({}),
        "item-icon": slot<{ item?: string }, { icon: boolean }>({
          props: { item: { kind: "string", from: "item.value" } },
          state: () => ({ icon: true }),
        }),
        panel: slot<{ value?: string }, { label?: string }>({
          props: { value: { kind: "string", from: "item" } },
          state: (_, { props }) => ({ label: props.value }),
        }),
      }),
    })
  )
  const sections = createSections(scope)
  // @ts-expect-error The schema requires group even under a slot named group.
  sections.group().part("group-label")
  assert.deepEqual(sections.grid()[toMixin]().args[1], {})
  assert.deepEqual(
    sections.grid({ offset: 2 }).part("week")[toMixin]().args[1],
    {}
  )
  assert.deepEqual(sections.input({ end: true })[toMixin]().args[1], {
    end: true,
  })
  assert.equal(
    sections.radioGroup({ name: "style" })[toMixin]().args[1].id,
    undefined
  )
  assert.equal(
    sections.segment({ segment: { key: "x" } })[toMixin]().args[1].id,
    undefined
  )
  assert.equal(sections.item("settings").part("panel").state.label, "settings")
  assert.equal(sections.item("settings").part("item-icon").state.icon, true)
  const entry = sections
    .group({ id: "tools" })
    .part("item", { value: "settings" })
  assert.equal(entry[toMixin]().args[1].group, "tools")
  assert.equal(entry[toMixin]().args[1].id, undefined)
  assert.equal(entry.part("item-indicator")[toMixin]().args[1].item, "settings")
  const row = sections.item({ id: "row", value: "settings" })
  assert.equal(row.part("item-indicator")[toMixin]().args[1].item, "settings")
  assert.equal(
    sections.thumb({ index: 2 }).part("thumb-input")[toMixin]().args[1].index,
    2
  )
  assert.equal(
    sections.chip("a").part("chip-remove")[toMixin]().args[1].value,
    "a"
  )
  assert.equal(
    sections.grid({ offset: 3 }).part("day", { value: "today" })[toMixin]()
      .args[1].offset,
    3
  )
  const search = createSearchField(scope, { defaultValue: "Remix" })
  assert.equal(search.input().state.name, "Search")
  assert.equal(search.input().state.length, 5)
  assert.equal(search.input().state.type, "text")

  const menu = createMenu(scope)
  assert.equal(menu.item("copy")[toMixin]().args[1].id, "copy")
  assert.equal(
    menu.item("copy", { id: "first" })[toMixin]().args[1].id,
    "first"
  )
  const checked = menu.checkboxItem("wrap", { checked: true })
  assert.equal(checked.indicator().present, true)
  menu.instance.part("checkbox-item", { value: "wrap", checked: true })
  const unchecked = menu.checkboxItem("wrap", { checked: false })
  assert.equal(unchecked.indicator().present, false)
  assert.equal(checked.indicator().state.checked, true)
  menu.instance.part("radio-group", {
    id: "theme",
    name: "theme",
    value: "dark",
  })
  const radios = menu.radioGroup({ name: "theme", value: "light" })
  assert.equal(radios.radioItem({ value: "dark" }).indicator().present, false)
  assert.equal(radios.radioItem({ value: "light" }).indicator().present, true)

  const choice = radios.radioItem({ value: "light" })
  const child = {
    queueTask() {},
    signal: controller.signal,
    update: async () => controller.signal,
  }
  const stopChoice = choice.subscribe(child)
  assert.equal(typeof stopChoice, "function")
  stopChoice()
  const themeGroup = menu.radioGroup({ name: "theme" })
  themeGroup.subscribe(child)
  const density = menu.part("radio-group", { name: "density" })
  assert.notEqual(
    themeGroup[toMixin]().args[1].id,
    density[toMixin]().args[1].id
  )
  const other = density.radioItem({ value: "light", disabled: true })
  assert.notEqual(choice[toMixin]().args[1].id, other[toMixin]().args[1].id)
  assert.equal(other.indicator().state.disabled, true)
  assert.equal(choice.indicator().state.disabled, false)
  assert.throws(() => menu.item().subscribe(child), /stable id or value/)
  const unnamed = menu.item()
  void unnamed.state.highlighted
  assert.throws(() => unnamed.subscribe(child), /stable id or value/)
  const save = menu.item("save")
  save.subscribe(child)
  const locked = menu.item("save", { disabled: true })
  assert.equal("disabled" in locked, false)
  assert.equal(locked.state.disabled, true)
  assert.equal(save.state.disabled, false)
  const disabledHtml = await renderToString(<div mix={locked}>Save</div>)
  assert.match(disabledHtml, /aria-disabled="true"/)
  assert.match(disabledHtml, /data-disabled/)
  const enabled = await renderToString(<div mix={save}>Save</div>)
  assert.doesNotMatch(enabled, /aria-disabled|data-disabled/)
  assert.equal(save[toMixin]().args[1].id, locked[toMixin]().args[1].id)
  assert.equal(
    menu.item({ value: "save", disabled: true })[toMixin]().args[1].id,
    "save"
  )
  assert.notEqual(
    save[toMixin]().args[1].id,
    menu.item("other")[toMixin]().args[1].id
  )
  const copy = { value: "copy" }
  const previewed = menu.item(copy)
  void previewed.state.highlighted
  previewed.subscribe(child)
  assert.equal(previewed[toMixin]().args[1].id, "copy")
  const freshCopy = menu.item(copy)
  freshCopy.subscribe(child)
  assert.equal(freshCopy[toMixin]().args[1].id, "copy")
  assert.deepEqual(copy, { value: "copy" })
  const otherCopy = menu.item({ ...copy, id: "other" })
  otherCopy.subscribe(child)
  assert.equal(otherCopy[toMixin]().args[1].id, "other")
  const person = { name: "Ada" }
  const explicit = createSelect(scope).item({ id: "ada", value: person })
  explicit.subscribe(child)
  assert.equal(explicit[toMixin]().args[1].id, "ada")
  const keyed = definePrimitive({
    name: "keyed",
    state: () => ({}),
    api: () => ({ internal: { keyOf: (value: typeof person) => value.name } }),
    slots: (slot) => ({
      item: slot<{ value: typeof person }>({ props: { value: "key" } }),
    }),
  })
  const createKeyed = bindPrimitive(keyed)
  const custom = createKeyed(scope)
  const customItem = custom.item({ value: person })
  customItem.subscribe(child)
  assert.equal(customItem[toMixin]().args[1].id, "Ada")
  const people = createSelect(scope, {
    itemToValue: (user: typeof person) => user.name,
  })
  const adaItem = people.item({ value: person })
  adaItem.subscribe(child)
  assert.equal(adaItem[toMixin]().args[1].id, "Ada")
  const objItem = people.item({ value: { name: "[object Object]" } })
  objItem.subscribe(child)
  assert.equal(objItem[toMixin]().args[1].id, "[object Object]")
  const zeroItem = createSelect(scope).item({ value: { id: 0 } })
  zeroItem.subscribe(child)
  assert.equal(zeroItem[toMixin]().args[1].id, "0")
  assert.throws(
    () => createSelect(scope).item({ value: person }).subscribe(child),
    /itemToValue/
  )
  const dynamic = createSelect<typeof person>(scope, { itemToValue: undefined })
  assert.throws(
    () => dynamic.item({ value: person }).subscribe(child),
    /itemToValue/
  )
  dynamic.setOptions({ itemToValue: (user) => user.name })
  const dynamicItem = dynamic.item({ value: person })
  dynamicItem.subscribe(child)
  assert.equal(dynamicItem[toMixin]().args[1].id, "Ada")
  dynamic.setOptions({ itemToValue: undefined })
  assert.throws(
    () => dynamic.item({ value: person }).subscribe(child),
    /itemToValue/
  )

  const seen: (string | null)[] = []
  const merged = createSelect(scope, {
    items: [
      { value: "a", label: "Alpha" },
      { value: "b", label: "Beta" },
    ],
    value: "a",
    onValueChange(next) {
      seen.push(next)
    },
  })
  merged.setOptions({ value: "b" })
  assert.equal(merged.value().state.label, "Beta")
  merged.api.setValue("a")
  assert.deepEqual(seen, ["a"])

  assert.equal(choice.state.checked, true)
  assert.equal(choice.indicator().present, true)

  const accordion = createAccordion(scope)
  const disabled = accordion.item("account", { disabled: true })
  assert.equal(disabled.trigger().state.disabled, true)
  accordion.instance.part("item", { value: "account", disabled: true })
  assert.equal(
    accordion.item("account", { disabled: false }).part("trigger").state
      .disabled,
    false
  )

  const createWithIndicator = bindPrimitive(tabsPrimitive, {
    features: [tabsIndicator],
  })
  const createWithIcons = bindPrimitive(tabsPrimitive, {
    features: [tabsItemIcons],
  })
  const withIcons = createWithIcons(scope)
  const withIndicator = createWithIndicator(scope)
  assert.equal(withIcons.tabIcon({ mirror: true }).state.mirror, true)
  assert.equal(withIndicator.indicator().state.orientation, "horizontal")
  assert.equal("indicator" in withIcons, false)
  assert.equal("tabIcon" in withIndicator, false)
  assert.throws(() => withIcons.part("indicator"), /Unknown slot/)
  assert.throws(() => withIndicator.part("tab-icon"), /Unknown slot/)

  const initial = createTabs(scope)
  initial.tab("disabled", { disabled: true })
  initial.tab("enabled")
  assert.equal(initial.panel("disabled").present, false)
  assert.equal(initial.panel("enabled").present, true)

  const tabs = createTabs(scope)
  const part = tabs.instance.part("tab", { value: "billing", disabled: true })
  const preview = tabs.tab("billing", { disabled: false })
  assert.equal(preview.state.disabled, false)
  assert.equal(part.props.disabled, true)
  const transient = tabs.tab("transient")
  void transient.state
  const instance: PrimitiveInstance = tabs.instance
  const first = instance.part("tab", { value: "transient" }, true)
  await Promise.resolve()
  assert.notEqual(instance.part("tab", { value: "transient" }, true), first)
  const otp = createOTPInput(scope, { maxLength: 4, defaultValue: "12" })
  assert.equal(otp.slot({ index: 1 })[toMixin]().args[1].id, "1")
  assert.equal(otp.slot({ index: 0 }).state.char, "1")
  assert.equal(otp.slot({ index: 2 }).state.char, null)
  const otpHtml = await renderToString(
    <div mix={otp.root()}>
      <input mix={otp.control()} />
      <div mix={otp.group()}>
        {[0, 1, 2, 3].map((index) => {
          const cell = otp.slot({ index })
          return (
            <span key={index} mix={cell}>
              {cell.state.char}
            </span>
          )
        })}
      </div>
    </div>
  )
  assert.match(otpHtml, /data-slot="otp-input"/)
  assert.match(otpHtml, /value="12"/)
  assert.match(otpHtml, /maxlength="4"/)
  assert.equal(otpHtml.match(/data-slot="otp-input-slot"/g)?.length, 4)

  const sampleFile = new File(["report"], "report.pdf", {
    type: "application/pdf",
    lastModified: 100,
  })
  const files = createFileInput(scope, { defaultValue: [sampleFile] })
  const fileItem = files.item({ file: sampleFile })
  const autoValue = fileItem[toMixin]().args[1].value
  assert.equal(typeof autoValue, "string")
  assert.ok(autoValue)
  assert.equal(fileItem.state.index, 0)
  assert.equal(fileItem.remove()[toMixin]().args[1].value, autoValue)
  const fileHtml = await renderToString(
    <div mix={files.root()}>
      <input mix={files.input()} />
      <button mix={files.trigger()}>Choose</button>
      <ul mix={files.list()}>
        <li mix={fileItem}>
          {sampleFile.name}
          <button mix={fileItem.remove()}>Remove</button>
        </li>
      </ul>
    </div>
  )
  assert.match(fileHtml, /data-slot="file-input"/)
  assert.match(fileHtml, /data-slot="file-input-item"/)
  assert.match(fileHtml, /aria-label="Remove report\.pdf"/)

  const globalPref = createPreference({
    values: ["light", "dark"] as const,
    defaultValue: "light",
    attribute: "data-ssr-theme",
    global: true,
  })
  const localPref = createPreference({
    values: ["comfortable", "compact"] as const,
    defaultValue: "comfortable",
    attribute: "data-ssr-density",
  })
  const prefsHtml = await renderToString(
    <Preferences preferences={[globalPref, localPref]} nonce="test-nonce">
      <span>Content</span>
    </Preferences>
  )
  assert.match(prefsHtml, /data-slot="preferences"/)
  assert.match(prefsHtml, /data-ssr-density="comfortable"/)
  assert.doesNotMatch(prefsHtml, /<div[^>]*data-ssr-theme=/)
  assert.match(prefsHtml, /<script[^>]*nonce="test-nonce"[^>]*>/)
  assert.match(prefsHtml, /data-ssr-theme/)
  assert.match(prefsHtml, /<span>Content<\/span>/)

  const overlayHtml = await renderToString(<OverlayHost />)
  assert.equal(overlayHtml, "")

  assert.equal(toMixin in tabs, true)
  assert.equal(toMixin in createDialog(scope), false)
  assert.equal(toMixin in menu, false)
  assert.equal(toMixin in createRadioGroup(scope), false)
  assert.equal(toMixin in createToastRegion(scope), false)
  const rootMixHtml = await renderToString(
    <div mix={tabs}>
      <div mix={tabs.list()}>
        <button mix={tabs.tab("a")}>A</button>
      </div>
    </div>
  )
  assert.match(rootMixHtml, /data-slot="tabs"/)
  assert.match(rootMixHtml, /role="tablist"/)

  function InlineScopesDemo(handle: Handle) {
    const a = createTabs({ id: handle.id, signal: handle.signal })
    const b = createTabs({ id: handle.id, signal: handle.signal })
    assert.notEqual(a.instance.id, b.instance.id)
    return () => (
      <>
        <div mix={a} />
        <div mix={b} />
      </>
    )
  }
  await renderToString(<InlineScopesDemo />)

  const tokenInput = createTokenInput(scope)
  assert.deepEqual(
    bindTokens(
      { signal: scope.signal, update: async () => scope.signal },
      tokenInput
    )(),
    []
  )
  assert.equal(
    calendar
      .grid()
      .part("week", {} as never)
      [toMixin]().args[1].id,
    undefined
  )
  assert.equal(
    cities.part("chip", {} as never)[toMixin]().args[1].id,
    undefined
  )

  function FieldContextSsr(handle: Handle) {
    const field = createField(handle, { name: "email" })
    const input = createInput(handle)
    return () => (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Email</label>
          <input mix={input} />
          <p mix={field.description()}>Work email</p>
        </field.Context>
      </div>
    )
  }
  const fieldContextHtml = await renderToString(<FieldContextSsr />)
  const labelFor = fieldContextHtml.match(/<label[^>]*for="([^"]+)"/)?.[1]
  assert.ok(labelFor)
  assert.match(fieldContextHtml, new RegExp(`<input[^>]*id="${labelFor}"`))
  assert.match(fieldContextHtml, /<input[^>]*name="email"/)
  assert.match(fieldContextHtml, /<input[^>]*data-slot="input"/)
  assert.match(fieldContextHtml, /<input[^>]*aria-describedby="[^"]+"/)

  function GroupFieldOption(handle: Handle<{ value: string }>) {
    const checkbox = createCheckbox(handle, { value: handle.props.value })
    return () => <button mix={checkbox}>{handle.props.value}</button>
  }
  function GroupFieldSsr(handle: Handle) {
    const field = createField(handle, { name: "channels" })
    const group = createCheckboxGroup(handle)
    return () => (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Channels</label>
          <div mix={group.group()}>
            <group.Context>
              <GroupFieldOption value="email" />
            </group.Context>
          </div>
        </field.Context>
      </div>
    )
  }
  const groupFieldHtml = await renderToString(<GroupFieldSsr />)
  const groupFor = groupFieldHtml.match(/<label[^>]*for="([^"]+)"/)?.[1]
  assert.ok(groupFor)
  assert.match(groupFieldHtml, new RegExp(`<div[^>]*id="${groupFor}"`))
  assert.doesNotMatch(
    groupFieldHtml,
    new RegExp(`<button[^>]*id="${groupFor}"`)
  )

  function ChildToggle(handle: Handle<{ value: string }>) {
    const toggle = createToggle(handle, { value: handle.props.value })
    return () => <button mix={toggle}>{handle.props.value}</button>
  }
  function ChildToggleGroup(handle: Handle) {
    const group = createToggleGroup(handle, { defaultValue: ["left"] })
    return () => (
      <div mix={group.group()}>
        <group.Context>
          <ChildToggle value="left" />
        </group.Context>
      </div>
    )
  }
  function ToolbarContextSsr(handle: Handle) {
    const toolbar = createToolbar(handle)
    return () => (
      <div mix={toolbar}>
        <toolbar.Context>
          <ChildToggleGroup />
        </toolbar.Context>
      </div>
    )
  }
  const toolbarContextHtml = await renderToString(<ToolbarContextSsr />)
  assert.match(toolbarContextHtml, /aria-pressed="true"/)

  function SubMenuSsr(handle: Handle) {
    const sub = createMenu(handle)
    return () => <div mix={sub.trigger()}>Recent</div>
  }
  function RootMenuSsr(handle: Handle) {
    const menu = createMenu(handle)
    return () => (
      <>
        <button mix={menu.trigger()}>File</button>
        <menu.Context>
          <SubMenuSsr />
        </menu.Context>
      </>
    )
  }
  function MenubarContextSsr(handle: Handle) {
    const bar = createMenubar(handle)
    return () => (
      <div mix={bar}>
        <bar.Context>
          <RootMenuSsr />
        </bar.Context>
      </div>
    )
  }
  const menubarContextHtml = await renderToString(<MenubarContextSsr />)
  assert.match(menubarContextHtml, /<button[^>]*role="menuitem"/)
  assert.match(menubarContextHtml, /<div[^>]*role="menuitem"/)

  function TriggerMenuSsr(handle: Handle) {
    const menu = createTriggerMenu(handle, {
      triggers: [{ char: "@", type: "mention", items: [] }],
    })
    assert.ok(menu.instance)
    return () => <div mix={menu.content()} />
  }
  function TokenContextSsr(handle: Handle) {
    const input = createTokenInput(handle)
    return () => (
      <input.Context>
        <div mix={input.editor()} />
        <TriggerMenuSsr />
      </input.Context>
    )
  }
  await renderToString(<TokenContextSsr />)

  function FormInputSsr(handle: Handle) {
    const multi = createSelect(handle, {
      name: "topics",
      multiple: true,
      defaultValue: ["design", "docs"],
      items: ["design", "docs", "eng"],
    })
    const box = createCheckbox(handle, { name: "agree", defaultChecked: true })
    const picker = createDatePicker(handle, {
      mode: "range",
      name: "dates",
    })
    return () => (
      <form>
        <multi.FormInput />
        <box.FormInput />
        <picker.FormInput />
      </form>
    )
  }
  const formInputHtml = await renderToString(<FormInputSsr />)
  assert.match(formInputHtml, /<textarea[^>]*data-slot="select-form-input"/)
  assert.match(formInputHtml, /<input[^>]*name="topics"[^>]*value="design"/)
  assert.match(formInputHtml, /<input[^>]*name="topics"[^>]*value="docs"/)
  assert.match(formInputHtml, /<input[^>]*name="agree"/)
  assert.match(formInputHtml, /name="dates"/)

  function ToolbarAutoItemSsr(handle: Handle) {
    const toolbar = createToolbar(handle)
    const menu = createMenu(handle)
    const field = createInput(handle)
    return () => (
      <div mix={toolbar}>
        <toolbar.Context>
          <button mix={menu.trigger()}>Share</button>
          <input mix={field} />
        </toolbar.Context>
      </div>
    )
  }
  const toolbarAutoHtml = await renderToString(<ToolbarAutoItemSsr />)
  assert.match(toolbarAutoHtml, /<button[^>]*data-orientation="horizontal"/)
  assert.match(toolbarAutoHtml, /<input[^>]*data-orientation="horizontal"/)

  assert.equal(typeof createPopover(scope).anchor, "function")
  assert.equal("anchor" in createDialog(scope), false)

  function ViewportSsr(handle: Handle) {
    const pop = createPopover(handle)
    const sheet = createPopover(handle, { presentation: "sheet" })
    const dlg = createDialog(handle)
    return () => (
      <>
        <div mix={pop.viewport()}>
          <div mix={pop.content()}>Pop</div>
        </div>
        <div mix={sheet.viewport()}>
          <div mix={sheet.content()}>Sheet</div>
        </div>
        <div mix={dlg.viewport()}>
          <div mix={dlg.content()}>Dialog</div>
        </div>
      </>
    )
  }
  const viewportHtml = await renderToString(<ViewportSsr />)
  assert.match(
    viewportHtml,
    /<div[^>]*data-slot="popover-viewport"[^>]*style="display:contents"/
  )
  assert.match(viewportHtml, /<div[^>]*data-slot="popover-viewport">/)
  assert.match(
    viewportHtml,
    /<div[^>]*data-slot="dialog-viewport"[^>]*hidden[^>]*data-presentation="dialog"/
  )

  function RadioRatingFormInputSsr(handle: Handle) {
    const radio = createRadioGroup(handle, {
      name: "plan",
      defaultValue: "pro",
    })
    const seg = createSegmentedControl(handle, {
      name: "theme",
      defaultValue: "dark",
    })
    const rate = createRating(handle, { name: "score", max: 3, step: 0.5 })
    return () => (
      <form>
        <radio.FormInput
          values={[{ value: "free" }, { value: "pro", disabled: true }]}
        />
        <seg.FormInput values={["light", "dark"]} />
        <rate.FormInput />
      </form>
    )
  }
  const radioRatingHtml = await renderToString(<RadioRatingFormInputSsr />)
  assert.match(
    radioRatingHtml,
    /<input[^>]*type="radio"[^>]*name="plan"[^>]*value="free"/
  )
  assert.match(
    radioRatingHtml,
    /<input[^>]*type="radio"[^>]*name="plan"[^>]*value="pro"[^>]*disabled/
  )
  assert.match(
    radioRatingHtml,
    /<input[^>]*type="radio"[^>]*name="theme"[^>]*value="dark"/
  )
  assert.equal(radioRatingHtml.match(/name="score"/g)?.length, 6)

  function NestedNavChild(handle: Handle) {
    const sub = createNavigationMenu(handle, { orientation: "vertical" })
    return () => <div mix={sub} />
  }
  function NestedNavParent(handle: Handle) {
    const nav = createNavigationMenu(handle)
    return () => (
      <nav mix={nav}>
        <nav.Context item="components">
          <NestedNavChild />
        </nav.Context>
      </nav>
    )
  }
  const nestedNavHtml = await renderToString(<NestedNavParent />)
  assert.match(
    nestedNavHtml,
    /<div[^>]*data-slot="navigation-menu"[^>]*data-nested/
  )

  function TriggerMenuEditorSsr(handle: Handle) {
    const field = createField(handle, { name: "notes" })
    const tm = createTriggerMenu(handle, {
      triggers: [{ char: "@", items: [{ value: "ada", label: "Ada" }] }],
    })
    return () => (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Notes</label>
          <textarea mix={tm.editor(textFieldAdapter)} />
        </field.Context>
      </div>
    )
  }
  const tmEditorHtml = await renderToString(<TriggerMenuEditorSsr />)
  const tmLabelFor = tmEditorHtml.match(/<label[^>]*for="([^"]+)"/)?.[1]
  assert.ok(tmLabelFor)
  assert.match(tmEditorHtml, new RegExp(`<textarea[^>]*id="${tmLabelFor}"`))
  assert.match(tmEditorHtml, /<textarea[^>]*name="notes"/)

  controller.abort()

  console.log("PASS: All SSR test suites passed!")
}

await checkPrimitiveContract()
console.log("PASS: Shared custom primitive contract")
await runSsrTests()
await checkLifecycleHelpersSSR()
