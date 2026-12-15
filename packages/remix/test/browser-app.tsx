import { createRoot, css, on, Portal, ref, type Handle } from "remix/component"
import {
  createFocusRecovery,
  createPreference,
  definePrimitive,
  type PrimitiveInstance,
} from "@ui-sdk/core"
import { bindPrimitive, type PrimitiveBehavior } from "../src/primitive.ts"
import { createAgent } from "../src/agent.ts"
import { createConfirm } from "../src/alert-dialog.ts"
import { createButton } from "../src/button.ts"
import { createCheckbox, createCheckboxGroup } from "../src/checkbox.ts"
import { createField } from "../src/field.ts"
import { createMenubar } from "../src/menubar.ts"
import { createToggle, createToggleGroup } from "../src/toggle.ts"
import { createToolbar } from "../src/toolbar.ts"
import { createTriggerMenu, textFieldAdapter } from "../src/trigger-menu.ts"
import { createNavigationMenu } from "../src/navigation-menu.ts"
import { createRadioGroup } from "../src/radio.ts"
import { createSegmentedControl } from "../src/segmented-control.ts"
import { createSwitch } from "../src/switch.ts"
import { createCarousel } from "../src/carousel.ts"
import { createTokenInput, bindTokens } from "../src/token-input.ts"
import { createTabs } from "../src/tabs.ts"
import { createProgress } from "../src/progress.ts"
import { createRating } from "../src/rating.ts"
import { createSelect } from "../src/select.ts"
import { createMenu } from "../src/menu.ts"
import { createNumberInput } from "../src/number-input.ts"
import { createDialog } from "../src/dialog.ts"
import { createPopover } from "../src/popover.ts"
import { createInput } from "../src/input.ts"
import { createToaster } from "../src/toast.ts"
import { OverlayHost, createOverlays } from "../src/overlays.ts"
import { Preferences } from "../src/preferences.tsx"
import { LifecycleHelpers, helperState } from "./lifecycle-helpers"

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
const createSearchField = bindPrimitive(searchField)
const createStyled = bindPrimitive(
  definePrimitive({
    name: "styled",
    state: () => ({}),
    api: () => ({}),
    slots: (slot) => ({
      root: slot({
        attrs: () => ({
          style: `--tokens: {dark: blue; light: yellow}; /* ignored: ; */ --example: "a;b"; background-image: url(data:image/gif;base64,R0lGODlhAQABAAAAACw=); color: blue`,
        }),
      }),
    }),
  })
)

let searchSubscriptions = () => 0
const perfState = {
  get searchSubscriptions() {
    return searchSubscriptions()
  },
  tabsOwnerRenders: 0,
  menuOwnerRenders: 0,
  buttonClicks: 0,
  lastMenuItem: "",
  resolvePending: null as null | (() => void),
}

function Controlled(handle: Handle) {
  let checked = false
  return () => (
    <>
      <button
        id="external"
        mix={on("click", () => {
          checked = !checked
          handle.update()
        })}
      >
        Toggle
      </button>
      <ControlledSwitch
        checked={checked}
        change={(next) => {
          checked = next
          handle.update()
        }}
      />
    </>
  )
}

function ControlledSwitch(
  handle: Handle<{ checked: boolean; change: (value: boolean) => void }>
) {
  let reads = 0
  let notified = false
  const control = createSwitch(handle, {
    checked: handle.props.checked,
    onCheckedChange: handle.props.change,
  })
  const stop = control.instance.subscribe(() => {
    if (handle.props.checked) {
      notified = true
    }
  })
  handle.signal.addEventListener("abort", stop, { once: true })
  const root = control.root()
  return () => {
    reads++
    control.setOptions({
      checked: handle.props.checked,
      onCheckedChange: handle.props.change,
    })
    const checked = root.state.checked
    return (
      <button
        id="controlled"
        mix={root}
        data-notified={String(notified)}
        data-reads={reads}
      >
        {String(checked)}
      </button>
    )
  }
}

const customForm = definePrimitive({
  name: "custom-form",
  state: () => ({ multiple: true }),
  api: () => ({}),
  slots: (slot) => ({
    "form-input": slot<{}, { values: string[] }>({
      state: () => ({ values: ["custom"] }),
    }),
  }),
})
const createCustomForm = bindPrimitive(customForm)

function BoundForm(handle: Handle) {
  const scope = { id: handle.id, signal: handle.signal }
  const custom = createCustomForm(scope)
  const select = createSelect(scope, {
    multiple: true,
    name: "topic",
    defaultValue: ["a"],
  })
  const input = select.formInput()
  input.subscribe(handle, "values")
  const customInput = custom.formInput()
  customInput.subscribe(handle)
  return () => (
    <form id="bound-form">
      <output>{customInput.state.values.join(",")}</output>
      <button
        type="button"
        mix={on("click", () => {
          select.api.setValue(["b", "c"])
        })}
      >
        Change
      </button>
      <textarea mix={input} />
      {input.state.values.map((value) => (
        <input key={value} mix={select.valueInput(value)} />
      ))}
    </form>
  )
}

function BoundRating(handle: Handle) {
  const rating = createRating({ id: handle.id, signal: handle.signal })
  return () => (
    <section id="bound-rating">
      <Star rating={rating} index={1} />
      <Star rating={rating} index={2} />
      <button
        mix={on("click", () => {
          rating.api.setValue(1)
        })}
      >
        Rate one
      </button>
    </section>
  )
}

function Star(
  handle: Handle<{ rating: ReturnType<typeof createRating>; index: number }>
) {
  const { rating, index } = handle.props
  const item = rating.item({ index })
  item.subscribe(handle, "fill")
  return () => <span mix={item}>{item.state.fill}</span>
}

function BoundSearch(handle: Handle) {
  const search = createSearchField({ id: handle.id, signal: handle.signal })
  return () => (
    <section id="bound-search">
      <SearchValue search={search} />
      <Clear search={search} />
    </section>
  )
}

type Search = PrimitiveBehavior<typeof searchField>

function SearchValue(handle: Handle<{ search: Search }>) {
  const { search } = handle.props
  search.subscribe(handle)
  const input = search.input()
  input.subscribe(handle, "present")
  return () => (
    <>
      <input mix={input} />
      <output>{search.state.value}</output>
    </>
  )
}

function Clear(handle: Handle<{ search: Search }>) {
  const clear = handle.props.search.part("clear")
  clear.subscribe(handle)
  let renders = 0
  return () => (
    <span data-renders={++renders}>
      {clear.present && <button mix={clear}>Clear</button>}
    </span>
  )
}

function SearchOutput(
  handle: Handle<{ search: Search; changes: () => number }>
) {
  const { search } = handle.props
  search.subscribe(handle)
  let renders = 0
  return () => (
    <output data-renders={++renders}>
      {search.state.value} ({handle.props.changes()})
    </output>
  )
}

function OwnedState(handle: Handle) {
  let visible = true
  let renders = 0
  let changes = 0
  const search = createSearchField({ id: handle.id, signal: handle.signal })
  const stop = search.instance.subscribe(() => {
    changes++
  })
  handle.signal.addEventListener("abort", stop, { once: true })

  searchSubscriptions = countSubscriptions(search.instance)

  return () => (
    <section id="owned-state" data-renders={++renders}>
      <button
        id="set-search"
        mix={on("click", () => {
          search.api.set("a")
          search.api.set("ab")
        })}
      >
        Set search
      </button>
      <button
        id="toggle-search"
        mix={on("click", () => {
          visible = !visible
          handle.update()
        })}
      >
        Toggle search
      </button>
      {visible && <SearchOutput search={search} changes={() => changes} />}
    </section>
  )
}

function PerfTabs(handle: Handle) {
  const items = Array.from({ length: 500 }, (_, i) => `tab-${i}`)
  const tabs = createTabs(
    { id: handle.id, signal: handle.signal },
    { defaultValue: "tab-0" }
  )
  const { root, list, tab, panel } = tabs

  return () => {
    perfState.tabsOwnerRenders++
    return (
      <section id="perf-tabs">
        <div mix={root()}>
          <div mix={list()}>
            {items.map((value) => (
              <button key={value} mix={tab(value)}>
                {value}
              </button>
            ))}
          </div>
          {items.map((value) => (
            <div key={value} mix={panel(value)}>
              Panel {value}
            </div>
          ))}
        </div>
      </section>
    )
  }
}

function Highlight(handle: Handle) {
  const menu = createMenu(handle)
  const content = menu.content()
  let renders = 0
  return () => (
    <section id="highlight" data-renders={++renders}>
      <button mix={menu.trigger()}>Open</button>
      {content.present && (
        <div mix={content}>
          {["File", "Edit", "View"].map((value) => (
            <Choice
              key={value}
              menu={menu}
              value={value}
              unread={value === "Edit"}
            />
          ))}
        </div>
      )}
    </section>
  )
}

function Choice(
  handle: Handle<{
    menu: ReturnType<typeof createMenu>
    value: string
    label?: string
    disabled?: boolean
    unread?: boolean
  }>
) {
  const { menu, value } = handle.props
  menu.item(value).subscribe(handle)
  let renders = 0
  return () => {
    const { disabled, unread, label } = handle.props
    const item = menu.item(value, { disabled })
    return (
      <div
        mix={item}
        data-renders={++renders}
        data-current={unread ? undefined : String(item.state.highlighted)}
      >
        {label ?? value}
      </div>
    )
  }
}

function Status(
  handle: Handle<{ toggle: ReturnType<typeof createToggle>; watch: boolean }>
) {
  const { toggle, watch } = handle.props
  const root = toggle.root()
  if (watch) {
    root.subscribe(handle)
  }
  let renders = 0
  return () => (
    <div id="status" data-renders={++renders}>
      {watch && root.state.pressed ? (
        <button mix={root}>Active</button>
      ) : (
        "Inactive"
      )}
    </div>
  )
}

type Meter = PrimitiveBehavior<typeof meter>

function Forward(handle: Handle<{ root: ReturnType<Meter["root"]> }>) {
  let shown = true
  return () => (
    <>
      <button
        mix={on("click", () => {
          shown = !shown
          handle.update()
        })}
      >
        Host
      </button>
      {shown && <button mix={handle.props.root}>Forwarded</button>}
    </>
  )
}

function Reader(handle: Handle<{ model: Meter }>) {
  const root = handle.props.model.root()
  root.subscribe(handle)
  return () => (
    <section id="reader">
      <span>{root.state.count}</span>
      <Forward root={root} />
    </section>
  )
}

const meter = definePrimitive({
  name: "live-meter",
  live: ["value"],
  state: () => ({ value: 0 }),
  api: ({ store }) => ({ set: (value: number) => store.set({ value }) }),
  slots: (slot) => ({
    root: slot<{}, { count: number }>({
      state: (state) => ({ count: state.value }),
      bind(_, { api }) {
        api.set(1)
        return () => api.set(0)
      },
    }),
    row: slot<
      { active?: boolean; stamp?: Date },
      { visible: boolean; stamp?: Date }
    >({
      props: { active: "boolean", stamp: "value" },
      present: (state, { props }) => !!props.active && state.value > 0,
      state: (state, { props }) => ({
        visible: !!props.active && state.value > 0,
        stamp: props.stamp,
      }),
    }),
    detail: slot<{}, { count: number }>({
      state: (state) => ({ count: state.value }),
      present: (state) => state.value > 0,
    }),
  }),
})
const createMeter = bindPrimitive(meter)

function Swapped(handle: Handle<{ model: Meter }>) {
  const root = handle.props.model.root()
  root.subscribe(handle)
  return () => <span mix={root}>{root.state.count}</span>
}

function Swap(handle: Handle) {
  const scope = { id: handle.id, signal: handle.signal }
  const first = createMeter(scope)
  const second = createMeter(scope)
  let current = first
  return () => (
    <section id="swap">
      <button
        mix={on("click", () => {
          current = current === first ? second : first
          handle.update()
        })}
      >
        Swap
      </button>
      <Swapped key={current.instance.id} model={current} />
    </section>
  )
}

function Detail(handle: Handle<{ model: Meter; watch: boolean }>) {
  const root = handle.props.model.root()
  root.subscribe(handle, "present")
  const detail = root.part("detail")
  if (handle.props.watch) {
    detail.subscribe(handle, "count")
  }
  return () => <output>{detail.state.count}</output>
}

function Related(handle: Handle) {
  const model = createMeter({ id: handle.id, signal: handle.signal })
  let watch = false
  return () => (
    <section id="related">
      <button
        mix={on("click", () => {
          model.api.set(model.state.value + 1)
        })}
      >
        Add
      </button>
      <button
        mix={on("click", () => {
          watch = !watch
          handle.update()
        })}
      >
        Watch
      </button>
      <Detail key={String(watch)} model={model} watch={watch} />
    </section>
  )
}

const rowCounter = definePrimitive({
  name: "row-counter",
  options: { update: "string" },
  state: ({ update }: { update: string }) => ({ update, count: 0 }),
  api: ({ store }) => ({
    increment: () => store.set({ count: store.get().count + 1 }),
  }),
  slots: (slot) => ({
    row: slot<{ active?: boolean }, { values: number[] }>({
      props: { active: "boolean" },
      attrs: ({ count }, { props }) => ({
        "data-count": props.active && count ? String(count) : undefined,
      }),
      state: ({ count }, { props }) => ({
        values: props.active ? [count] : [],
      }),
    }),
  }),
})
const createRowCounter = bindPrimitive(rowCounter)

function Counter(handle: Handle<{ bound: boolean }>) {
  const scope = handle.props.bound ? { signal: handle.signal } : handle
  const model = createRowCounter(scope, { update: "Add" })
  if (handle.props.bound) {
    model.row().subscribe(handle, "values")
  }
  return () => {
    const row = model.row({ active: true })
    return (
      <button
        id={handle.props.bound ? "bound-counter" : "owner-counter"}
        mix={[row, on("click", model.api.increment)]}
      >
        {model.state.update} {row.state.values[0]}
      </button>
    )
  }
}

function RepeatedRows(handle: Handle) {
  const model = createRowCounter({ signal: handle.signal }, { update: "Add" })
  return () => (
    <section id="repeated-rows">
      <button
        mix={[model.row({ active: true }), on("click", model.api.increment)]}
      >
        Add
      </button>
      <span mix={model.row()} />
    </section>
  )
}

function PassiveReads(handle: Handle) {
  let tasks = 0
  let renders = 0
  const scope = {
    signal: handle.signal,
    queueTask(task: Parameters<Handle["queueTask"]>[0]) {
      tasks++
      handle.queueTask(task)
    },
  }
  const toggle = createToggle(scope)
  const subscriptions = countSubscriptions(toggle.instance)
  const root = toggle.root()
  const read = () => [
    toggle.state.pressed,
    root.state.pressed,
    toggle.part("root").state.pressed,
    root.present,
  ]
  read()
  return () => (
    <section id="passive" data-renders={++renders}>
      <button mix={root}>{read().join("/")}</button>
      <button
        mix={on("click", (event) => {
          const values = read()
          event.currentTarget.textContent = [
            subscriptions(),
            tasks,
            ...values,
          ].join("/")
          toggle.api.toggle()
        })}
      >
        Read
      </button>
    </section>
  )
}

function CallbackRead(handle: Handle) {
  const toggle = createToggle(handle)
  const root = toggle.root()
  let pressed = false
  const stop = toggle.instance.subscribe(() => {
    pressed = root.state.pressed
  })
  handle.signal.addEventListener("abort", stop, { once: true })
  return () => (
    <button id="callback-read" mix={root}>
      {String(root.state.pressed)}/{String(pressed)}
    </button>
  )
}

function Mixed(handle: Handle) {
  const model = createMeter(handle)
  model.subscribe(handle)
  const root = model.root()
  const detail = model.detail()
  let renders = 0
  return () => (
    <section id="mixed" data-renders={++renders}>
      <button
        mix={[
          root,
          on("click", () => {
            model.api.set(2)
          }),
        ]}
      >
        {root.state.count}/{model.state.value}/{detail.state.count}/
        {String(detail.present)}
      </button>
    </section>
  )
}

function SiblingWrite(handle: Handle) {
  const model = createMeter({ id: handle.id, signal: handle.signal })
  const detail = model.detail()
  detail.subscribe(handle, "count")
  return () => (
    <section id="sibling-write">
      <i mix={model.root()} />
      <output mix={detail}>{detail.state.count}</output>
    </section>
  )
}

function Live(handle: Handle) {
  const model = createMeter(handle)
  model.subscribe(handle)
  const detail = model.detail()
  const mount = ref(() => {
    model.api.set(1)
  })
  return () => (
    <section id="live">
      <span>
        {model.state.value}/{detail.state.count}/{String(detail.present)}
      </span>
      <i mix={mount} />
    </section>
  )
}

function ControlledRead(handle: Handle) {
  let pressed = false
  let renders = 0
  const toggle = createToggle(handle, { pressed })
  toggle.subscribe(handle)
  return () => {
    toggle.setOptions({ pressed })
    return (
      <button
        id="controlled-read"
        data-renders={++renders}
        mix={on("click", () => {
          pressed = !pressed
          handle.update()
        })}
      >
        {String(toggle.state.pressed)}
      </button>
    )
  }
}

function ControlledDialog(handle: Handle) {
  let open = false
  const dialog = createDialog(handle, { open })
  const content = dialog.content()
  content.subscribe(handle, "present")
  const toggle = on<HTMLButtonElement, "click">("click", () => {
    open = !open
    handle.update()
  })
  return () => {
    dialog.setOptions({ open })
    return (
      <section id="controlled-dialog">
        <button mix={toggle}>Open</button>
        {content.present && (
          <div mix={content} aria-label="Details">
            <button mix={toggle}>Close</button>
          </div>
        )}
      </section>
    )
  }
}

const counter = definePrimitive({
  name: "counter",
  options: { count: "number" },
  state: ({ count }: { count: number }) => ({ count }),
  api({ onOptions, store }) {
    onOptions(({ count }) => store.set({ count }))
    return {}
  },
  slots: (slot) => ({
    root: slot<{}, { count: number }>({ state: (state) => state }),
  }),
})
const createCounter = bindPrimitive(counter)

function OptionWrite(handle: Handle<{ mounted: boolean }>) {
  let count = 0
  const model = createCounter(handle, { count })
  const root = model.root()
  root.subscribe(handle, "count")
  return () => {
    model.setOptions({ count })
    return (
      <section id={handle.props.mounted ? "mounted-write" : "hostless-write"}>
        <button
          mix={on("click", () => {
            count++
            handle.update()
          })}
        >
          Add
        </button>
        <output mix={handle.props.mounted ? root : undefined}>
          {root.state.count}
        </output>
      </section>
    )
  }
}

function DynamicRow(
  handle: Handle<{ conditional?: boolean; reverse?: boolean }>
) {
  const model = createMeter({ id: handle.id, signal: handle.signal })
  const { conditional, reverse } = handle.props
  if (conditional) {
    model.subscribe(handle)
  } else {
    model.row().subscribe(handle, "visible", "stamp")
  }
  let active = true
  let renders = 0
  return () => {
    if (renders > 12) {
      throw new Error("Passing a fresh prop caused a render loop")
    }
    const current =
      active !== !!reverse
        ? model.row({ active: true, stamp: new Date(0) })
        : model.row()
    return (
      <section
        id={
          reverse
            ? "dynamic-reverse"
            : conditional
              ? "dynamic-presence"
              : "dynamic-row"
        }
        data-renders={++renders}
      >
        <button
          mix={on("click", () => model.api.set(model.state.value ? 0 : 1))}
        >
          Flip
        </button>
        <button
          mix={on("click", () => {
            active = !active
            handle.update()
          })}
        >
          Watch
        </button>
        {(!conditional || current.present) && (
          <output mix={current}>{String(current.state.visible)}</output>
        )}
      </section>
    )
  }
}

function Bindings(handle: Handle) {
  const scope = { id: handle.id, signal: handle.signal }
  const toggle = createToggle(scope)
  const model = createMeter(scope)
  let watch = true
  let disabled = false
  let value = "Alpha"
  let label: string | undefined
  let action = ""
  const menu = createMenu(handle, {
    onAction(next) {
      action = next
      handle.update()
    },
  })
  const content = menu.content()
  let renders = 0
  return () => (
    <section id="bindings" data-renders={++renders}>
      <button
        mix={on("click", () => {
          toggle.api.toggle()
        })}
      >
        Flip
      </button>
      <button
        mix={on("click", () => {
          watch = !watch
          handle.update()
        })}
      >
        Watch
      </button>
      <Status key={String(watch)} toggle={toggle} watch={watch} />
      <Reader model={model} />
      <button
        mix={on("click", () => {
          model.api.set(2)
        })}
      >
        Change
      </button>
      <button mix={menu.trigger()}>Choose</button>
      {content.present && (
        <div
          mix={[
            content,
            on("keydown", (event) => {
              if (event.key === "F2") {
                label = "Renamed"
                handle.update()
              } else if (event.key === "F4") {
                disabled = !disabled
                handle.update()
              } else if (event.key === "F3") {
                value = "Beta"
                label = undefined
                handle.update()
              }
            }),
          ]}
        >
          <Choice
            key={value}
            menu={menu}
            value={value}
            label={label}
            disabled={disabled}
          />
        </div>
      )}
      <output>{action}</output>
    </section>
  )
}

function PerfMenu(handle: Handle) {
  const items = Array.from({ length: 500 }, (_, i) => `item-${i}`)
  const menu = createMenu(handle)
  const { trigger, item } = menu
  const content = menu.content()

  return () => {
    perfState.menuOwnerRenders++
    return (
      <section id="perf-menu">
        <button id="perf-menu-trigger" mix={trigger()}>
          Open 500-item menu
        </button>
        {content.present ? (
          <div id="perf-menu-content" mix={content}>
            {items.map((value) => (
              <div
                key={value}
                mix={item(value, {
                  onSelect: () => {
                    perfState.lastMenuItem = value
                  },
                })}
              >
                {value}
              </div>
            ))}
          </div>
        ) : null}
      </section>
    )
  }
}

const records = definePrimitive({
  name: "records",
  state: () => ({ selected: "" }),
  api: (context) => ({
    select: (selected: string) => context.store.set({ selected }),
  }),
  slots: (slot) => ({
    row: slot<{ name?: string; value?: string }, { label: string }>({
      present: (state, part) => !state.selected || state.selected === part.key,
      state: () => ({ label: "Ready" }),
      props: { id: "id", name: "id", value: "string" },
      attrs: (_, { props }) => ({
        "data-token": props.id,
        "data-name": props.name,
      }),
    }),
    badge: slot<{ code?: string }>({
      props: { code: { kind: "string", from: "row.id" } },
      attrs: (_, { props }) => ({ "data-code": props.code }),
    }),
  }),
})
const createRecords = bindPrimitive(records)

function Records(handle: Handle) {
  const list = createRecords(handle)
  const row = list.row()
  const badge = row.part("badge")
  let renders = 0
  return () => {
    const inline = list.row({ value: "same" })
    const second = list.row({ value: "same" })
    const child = second.part("badge", { code: "override" })
    return (
      <section id="records">
        <button
          mix={on("click", () => {
            handle.update()
          })}
        >
          {++renders}
        </button>
        <div mix={row}>
          <span mix={badge} />
        </div>
        {inline.present && <div mix={inline}>{inline.state.label}</div>}
        {second.present && (
          <div mix={second}>
            <small mix={child}>{second.state.label}</small>
          </div>
        )}
      </section>
    )
  }
}

function Selection(handle: Handle) {
  const list = createRecords(handle)
  const first = list.row()
  const second = list.row()
  return () => (
    <section id="selection">
      {first.present && <div mix={first}>First</div>}
      {second.present && (
        <button
          mix={[
            second,
            on("click", (event) => {
              list.api.select(event.currentTarget.dataset.token!)
            }),
          ]}
        >
          Second
        </button>
      )}
    </section>
  )
}

function Slides(handle: Handle) {
  const slides = createCarousel(handle)
  const first = slides.item()
  return () => (
    <div aria-label="Slides" mix={slides.root()}>
      <div mix={slides.viewport()}>
        <div mix={slides.content()}>
          <div mix={first}>Slide {first.state.index + 1}</div>
          <div mix={slides.item()}>Slide 2</div>
        </div>
      </div>
    </div>
  )
}

function TokenLabels(
  handle: Handle<{ input: ReturnType<typeof createTokenInput> }>
) {
  const tokens = bindTokens(handle, handle.props.input)
  return () =>
    tokens().map(({ id, host, token, parts }) => (
      <Portal key={id} container={host}>
        <span mix={parts.token}>@{token.label}</span>
      </Portal>
    ))
}

function TokenEditor(handle: Handle) {
  let custom = true
  let value = [{ id: "sam", type: "person", value: "sam", label: "Sam" }]
  const other = createTokenInput(
    { id: handle.id, signal: handle.signal },
    { defaultValue: value }
  )
  let prefix = ""
  let readOnly = false
  const input = createTokenInput(handle, {
    value,
    readOnly,
  })
  const tokens = bindTokens(handle, input)
  return () => {
    input.setOptions({ value, readOnly })
    return (
      <section>
        <div mix={input.editor()}>
          {tokens().map(({ id, host, token, parts }) => (
            <Portal key={id} container={host}>
              <span id="custom-token" mix={parts.token}>
                {prefix}
                {token.label}{" "}
                {parts.token.state.readOnly ? "locked" : "editable"}
              </span>
            </Portal>
          ))}
        </div>
        <button
          id="rename-token"
          mix={on("click", () => {
            prefix = "@"
            handle.update()
          })}
        >
          Rename
        </button>
        <button
          id="lock-editor"
          mix={on("click", () => {
            readOnly = true
            value = [{ ...value[0], label: "Samuel" }]
            custom = false
            handle.update()
          })}
        >
          Lock
        </button>
        <div id="other-editor" mix={other.editor()} />
        {custom && <TokenLabels input={other} />}
      </section>
    )
  }
}

const globalPref = createPreference({
  values: ["light", "dark"] as const,
  defaultValue: "light",
  attribute: "data-test-theme",
  global: true,
})
const localPref = createPreference({
  values: ["comfortable", "compact"] as const,
  defaultValue: "comfortable",
  attribute: "data-test-density",
})

function PrefChild() {
  let renders = 0
  return () => (
    <span id="prefs-child" data-renders={++renders}>
      Child
    </span>
  )
}

function PreferencesDemo() {
  return () => (
    <section id="prefs-demo">
      <Preferences preferences={[globalPref, localPref]}>
        <PrefChild />
      </Preferences>
    </section>
  )
}

const hostOverlays = createOverlays()
const hostConfirm = createConfirm({ overlays: hostOverlays })
const hostToast = createToaster({ overlays: hostOverlays })

function OverlayDemo() {
  return () => (
    <section id="overlay-demo">
      <OverlayHost
        overlays={hostOverlays}
        toast={{ mix: [css({ borderRadius: "4px" })] }}
      />
    </section>
  )
}

function AutoHideVisibilityDemo(handle: Handle) {
  let hiddenPresses = 0
  const panel = definePrimitive({
    name: "auto-hide-panel",
    state: () => ({ open: false }),
    api: ({ store }) => ({
      toggle: () => store.set({ open: !store.get().open }),
    }),
    slots: (slot) => ({
      box: slot({
        present: (state) => state.open,
        press: () => {
          hiddenPresses++
          handle.update()
        },
        bind: (el) => {
          el.dataset.boundHidden = String(el.hidden)
          el.dataset.boundDisplay = getComputedStyle(el).display
        },
      }),
    }),
  })
  const createPanel = bindPrimitive(panel)
  const first = createPanel({ id: handle.id, signal: handle.signal })
  const second = createPanel({ id: handle.id, signal: handle.signal })
  return () => (
    <section
      id="auto-hide-bind"
      data-ids-distinct={String(first.instance.id !== second.instance.id)}
    >
      <button
        id="auto-hide-toggle"
        mix={on("click", () => {
          first.api.toggle()
        })}
      >
        Toggle
      </button>
      <button
        id="auto-hide-box"
        mix={[css({ display: "inline-flex" }), first.box()]}
      >
        Box
      </button>
      <output id="auto-hide-presses">{hiddenPresses}</output>
    </section>
  )
}

function SharedPartMountDemo(handle: Handle) {
  let showSecond = true
  const dialog = createDialog({ id: handle.id, signal: handle.signal })
  dialog.subscribe(handle)
  const close = dialog.close()
  let watchUpdates = 0
  close.subscribe({
    signal: handle.signal,
    async update() {
      watchUpdates++
      return handle.signal
    },
    queueTask: handle.queueTask,
  })
  return () => (
    <section
      id="shared-part-mount"
      data-open={String(dialog.state.open)}
      data-updates={String(watchUpdates)}
    >
      <button
        id="shared-open"
        mix={on("click", () => {
          dialog.api.open()
        })}
      >
        Open
      </button>
      <button
        id="shared-toggle-second"
        mix={on("click", () => {
          showSecond = !showSecond
          handle.update()
        })}
      >
        Toggle second
      </button>
      <button id="shared-close-1" mix={dialog.close()}>
        Close 1
      </button>
      {showSecond && (
        <button id="shared-close-2" mix={dialog.close()}>
          Close 2
        </button>
      )}
    </section>
  )
}

function CtxCheckboxItem(handle: Handle<{ value: string }>) {
  const box = createCheckbox(handle, { value: handle.props.value })
  return () => (
    <button id={`ctx-cb-${handle.props.value}`} mix={box}>
      {handle.props.value}
    </button>
  )
}

function CtxToolbarToggle(handle: Handle<{ value: string }>) {
  const toggle = createToggle(handle, { value: handle.props.value })
  return () => (
    <button id={`ctx-tb-${handle.props.value}`} mix={toggle}>
      {handle.props.value}
    </button>
  )
}

function CtxToolbarGroup(handle: Handle) {
  const group = createToggleGroup(handle, { defaultValue: ["left"] })
  return () => (
    <div mix={group.group()}>
      <group.Context>
        <CtxToolbarToggle value="left" />
        <CtxToolbarToggle value="right" />
      </group.Context>
    </div>
  )
}

function CtxSubmenu(handle: Handle) {
  const sub = createMenu(handle)
  const content = sub.content()
  return () => (
    <>
      <div id="ctx-sub-trigger" mix={sub.trigger()}>
        Recent
      </div>
      {content.present && (
        <div id="ctx-sub-content" mix={content}>
          <div mix={sub.item("doc")}>Doc</div>
        </div>
      )}
    </>
  )
}

function CtxMenubarMenu(handle: Handle<{ label: string }>) {
  const menu = createMenu(handle)
  const content = menu.content()
  return () => (
    <>
      <button id={`ctx-mb-${handle.props.label}`} mix={menu.trigger()}>
        {handle.props.label}
      </button>
      {content.present && (
        <div id={`ctx-mb-content-${handle.props.label}`} mix={content}>
          <menu.Context>
            <div mix={menu.item("new")}>New</div>
            <CtxSubmenu />
          </menu.Context>
        </div>
      )}
    </>
  )
}

function CtxMentionMenu(handle: Handle) {
  const menu = createTriggerMenu(handle, {
    triggers: [
      {
        char: "@",
        type: "mention",
        items: [{ value: "sam", label: "Sam" }],
      },
    ],
  })
  return () => {
    const content = menu.content()
    return content.present ? (
      <div id="ctx-mention-menu" mix={content}>
        <div mix={menu.list()}>
          {content.state.items.map(({ value, label }) => (
            <div key={value} mix={menu.item({ value, label })}>
              {label}
            </div>
          ))}
        </div>
      </div>
    ) : null
  }
}

function ContextProvidersDemo(handle: Handle) {
  const outer = createDialog(handle)
  const inner = createDialog(handle)
  let fieldDisabled = false
  let fieldInvalid = false
  const field = createField(handle, { name: "handle" })
  const fieldInput = createInput(handle)
  const groupField = createField(handle, { name: "alerts" })
  let selectedAlerts: string[] = []
  const cbGroup = createCheckboxGroup(handle, {
    onValueChange(next) {
      selectedAlerts = next
      handle.update()
    },
  })
  let toolbarLocked = true
  const toolbar = createToolbar(handle)
  const bar = createMenubar(handle)
  const tokenInput = createTokenInput(handle)
  return () => {
    field.setOptions({ disabled: fieldDisabled, invalid: fieldInvalid })
    const outerContent = outer.content()
    const innerContent = inner.content()
    const err = field.error()
    return (
      <section id="context-demo">
        <button id="ctx-open-outer" mix={outer.trigger()}>
          Open outer
        </button>
        {outerContent.present && (
          <Portal>
            <div id="ctx-outer-dialog" mix={outerContent}>
              <h2 mix={outer.title()}>Outer</h2>
              <button
                id="ctx-open-inner"
                mix={on("click", () => {
                  inner.api.open()
                })}
              >
                Open inner
              </button>
              <outer.Context>
                {innerContent.present && (
                  <Portal>
                    <div id="ctx-inner-dialog" mix={innerContent}>
                      <h2 mix={inner.title()}>Inner</h2>
                      <button id="ctx-close-inner" mix={inner.close()}>
                        Close inner
                      </button>
                    </div>
                  </Portal>
                )}
              </outer.Context>
            </div>
          </Portal>
        )}

        <div mix={field}>
          <field.Context>
            <label id="ctx-field-label" mix={field.label()}>
              Handle
            </label>
            <input id="ctx-field-input" mix={fieldInput} />
            <p mix={field.description()}>Unique name</p>
            {err.present && <div mix={err}>Required</div>}
          </field.Context>
        </div>
        <button
          id="ctx-toggle-field"
          mix={on("click", () => {
            fieldDisabled = !fieldDisabled
            fieldInvalid = !fieldInvalid
            handle.update()
          })}
        >
          Toggle field
        </button>

        <div mix={groupField}>
          <groupField.Context>
            <label id="ctx-group-label" mix={groupField.label()}>
              Alerts
            </label>
            <div id="ctx-cb-group" mix={cbGroup.group()}>
              <cbGroup.Context>
                <CtxCheckboxItem value="email" />
                <CtxCheckboxItem value="sms" />
              </cbGroup.Context>
            </div>
          </groupField.Context>
        </div>
        <output id="ctx-cb-value">{selectedAlerts.join(",")}</output>

        <div id="ctx-toolbar" mix={toolbar}>
          <toolbar.Context disabled={toolbarLocked}>
            <CtxToolbarGroup />
          </toolbar.Context>
        </div>
        <button
          id="ctx-unlock-toolbar"
          mix={on("click", () => {
            toolbarLocked = false
            handle.update()
          })}
        >
          Unlock toolbar
        </button>

        <div id="ctx-menubar" mix={bar}>
          <bar.Context>
            <CtxMenubarMenu label="file" />
            <CtxMenubarMenu label="edit" />
          </bar.Context>
        </div>

        <tokenInput.Context>
          <div
            id="ctx-token-editor"
            style={{ minHeight: "24px" }}
            mix={tokenInput.editor()}
          />
          <CtxMentionMenu />
        </tokenInput.Context>
      </section>
    )
  }
}

function UnconditionalPopupsDemo(handle: Handle) {
  const select = createSelect(handle, {
    placeholder: "Pick role",
    items: [
      { value: "viewer", label: "Viewer" },
      { value: "editor", label: "Editor" },
    ],
  })
  const dialog = createDialog(handle)
  const popover = createPopover(handle)
  const menu = createMenu(handle)
  let menuPicked = ""
  menu.setOptions({
    onAction(value) {
      menuPicked = value
      handle.update()
    },
  })
  return () => {
    const val = select.value()
    return (
      <section id="uncond-popups">
        <button id="uncond-select-trigger" mix={select.trigger()}>
          <span id="uncond-select-value" mix={val}>
            {val.state.label || "Pick role"}
          </span>
        </button>
        <div id="uncond-select-content" mix={select.content()}>
          <div
            id="uncond-select-viewer"
            mix={select.item("viewer", { label: "Viewer" })}
          >
            Viewer
          </div>
          <div
            id="uncond-select-editor"
            mix={select.item("editor", { label: "Editor" })}
          >
            Editor
          </div>
        </div>

        <button id="uncond-dialog-trigger" mix={dialog.trigger()}>
          Open uncond dialog
        </button>
        <div id="uncond-dialog-backdrop" mix={dialog.backdrop()} />
        <div id="uncond-dialog-content" mix={dialog.content()}>
          <h2 mix={dialog.title()}>Uncond Dialog</h2>
          <button id="uncond-dialog-close" mix={dialog.close()}>
            Close
          </button>
        </div>

        <button id="uncond-popover-trigger" mix={popover.trigger()}>
          Open uncond popover
        </button>
        <div id="uncond-popover-content" mix={popover.content()}>
          <button id="uncond-popover-close" mix={popover.close()}>
            Done
          </button>
        </div>

        <button id="uncond-menu-trigger" mix={menu.trigger()}>
          Open uncond menu
        </button>
        <div id="uncond-menu-content" mix={menu.content()}>
          <div id="uncond-menu-rename" mix={menu.item("rename")}>
            Rename
          </div>
        </div>
        <output id="uncond-menu-picked">{menuPicked}</output>
      </section>
    )
  }
}

function FormInputAndToolbarAutoDemo(handle: Handle) {
  const multi = createSelect(handle, {
    name: "tags",
    multiple: true,
    defaultValue: ["a"],
    items: [
      { value: "a", label: "Alpha" },
      { value: "b", label: "Beta" },
    ],
  })
  const box = createCheckbox(handle, { name: "ok" })
  const sw = createSwitch(handle, { name: "live", defaultChecked: true })
  const toolbar = createToolbar(handle)
  const menu = createMenu(handle)
  const size = createNumberInput(handle, { defaultValue: 14 })
  const popover = createPopover(handle)
  const insidePopover = createInput(handle)
  let submitted = ""
  return () => (
    <section id="form-input-toolbar-demo">
      <form
        id="fi-form"
        mix={on("submit", (event) => {
          event.preventDefault()
          submitted = [...new FormData(event.currentTarget)]
            .map(([k, v]) => `${k}=${v}`)
            .join("&")
          handle.update()
        })}
      >
        <button id="fi-select-trigger" type="button" mix={multi.trigger()}>
          Tags
        </button>
        <div mix={multi.content()}>
          <div id="fi-opt-a" mix={multi.item("a", { label: "Alpha" })}>
            Alpha
          </div>
          <div id="fi-opt-b" mix={multi.item("b", { label: "Beta" })}>
            Beta
          </div>
        </div>
        <multi.FormInput />
        <button id="fi-checkbox" type="button" mix={box}>
          Agree
        </button>
        <box.FormInput />
        <button id="fi-switch" type="button" mix={sw}>
          Live
        </button>
        <sw.FormInput />
        <button id="fi-submit" type="submit">
          Submit
        </button>
      </form>
      <output id="fi-submitted">{submitted}</output>

      <div id="tb-auto" mix={toolbar}>
        <toolbar.Context>
          <button id="tb-auto-menu" mix={menu.trigger()}>
            Share
          </button>
          <div mix={menu.content()}>
            <div mix={menu.item("email")}>Email</div>
          </div>
          <input id="tb-auto-size" mix={size.control()} />
          <button id="tb-auto-pop" mix={popover.trigger()}>
            Filter
          </button>
          <div id="tb-auto-pop-content" mix={popover.content()}>
            <input id="tb-auto-pop-input" mix={insidePopover} />
          </div>
        </toolbar.Context>
      </div>
    </section>
  )
}

function NestedNavSubmenu(handle: Handle) {
  const sub = createNavigationMenu(handle, { orientation: "vertical" })
  return () => (
    <div id="ergo-nav-sub" mix={sub}>
      <ul mix={sub.list()}>
        <li mix={sub.item("overlays")}>
          <button
            id="ergo-nav-sub-trigger"
            mix={sub.item("overlays").trigger()}
          >
            Overlays
          </button>
          <div id="ergo-nav-sub-content" mix={sub.item("overlays").content()}>
            <a href="#dialog" mix={sub.link()}>
              Dialog
            </a>
          </div>
        </li>
      </ul>
    </div>
  )
}

function ErgonomicsFiveDemo(handle: Handle) {
  const anchored = createPopover(handle)
  const responsivePop = createPopover(handle)
  const sheetPop = createPopover(handle, { presentation: "sheet" })
  const viewportDialog = createDialog(handle)
  let radioSubmitted = ""
  const radio = createRadioGroup(handle, {
    name: "speed",
    defaultValue: "standard",
  })
  const seg = createSegmentedControl(handle, {
    name: "density",
    defaultValue: "compact",
  })
  const rating = createRating(handle, {
    name: "score",
    max: 3,
    defaultValue: 2,
  })
  const nav = createNavigationMenu(handle)
  const editorField = createField(handle, { name: "notes" })
  const editorMenu = createTriggerMenu(handle, {
    triggers: [
      {
        char: "@",
        items: [{ value: "ada", label: "Ada" }],
      },
    ],
  })

  return () => {
    const editorContent = editorMenu.content()
    return (
      <section id="ergo-five-demo">
        <div style={{ display: "flex", gap: "180px" }}>
          <button id="ergo-anchor-trigger" mix={anchored.trigger()}>
            Open anchored
          </button>
          <div
            id="ergo-anchor-box"
            style={{ width: "120px" }}
            mix={anchored.anchor()}
          >
            Anchor box
          </div>
        </div>
        <div
          id="ergo-anchor-content"
          mix={anchored.content({ side: "bottom", align: "start" })}
        >
          Anchored body
        </div>

        <button id="ergo-vp-pop-trigger" mix={responsivePop.trigger()}>
          Open desktop viewport
        </button>
        <div id="ergo-vp-pop-vp" mix={responsivePop.viewport()}>
          <div id="ergo-vp-pop-content" mix={responsivePop.content()}>
            Desktop popover
          </div>
        </div>

        <button id="ergo-vp-sheet-trigger" mix={sheetPop.trigger()}>
          Open sheet viewport
        </button>
        <div id="ergo-vp-sheet-vp" mix={sheetPop.viewport()}>
          <div id="ergo-vp-sheet-content" mix={sheetPop.content()}>
            Sheet popover
            <button id="ergo-vp-sheet-close" mix={sheetPop.close()}>
              Close sheet
            </button>
          </div>
        </div>

        <button id="ergo-vp-dlg-trigger" mix={viewportDialog.trigger()}>
          Open dialog viewport
        </button>
        <div id="ergo-vp-dlg-vp" mix={viewportDialog.viewport()}>
          <div id="ergo-vp-dlg-content" mix={viewportDialog.content()}>
            <h2 mix={viewportDialog.title()}>Terms</h2>
            <button id="ergo-vp-dlg-close" mix={viewportDialog.close()}>
              Close terms
            </button>
          </div>
        </div>

        <form
          id="ergo-radio-form"
          mix={on("submit", (event) => {
            event.preventDefault()
            radioSubmitted = new URLSearchParams(
              new FormData(event.currentTarget) as unknown as Record<
                string,
                string
              >
            ).toString()
            handle.update()
          })}
        >
          <div mix={radio.group()}>
            <button id="ergo-radio-standard" mix={radio.root("standard")}>
              Standard
            </button>
            <button id="ergo-radio-express" mix={radio.root("express")}>
              Express
            </button>
            <radio.FormInput
              values={[{ value: "standard" }, { value: "express" }]}
            />
          </div>
          <div mix={seg}>
            <button id="ergo-seg-compact" mix={seg.item("compact")}>
              Compact
            </button>
            <button id="ergo-seg-cozy" mix={seg.item("cozy")}>
              Cozy
            </button>
            <seg.FormInput values={["compact", "cozy"]} />
          </div>
          <div mix={rating}>
            {[1, 2, 3].map((index) => (
              <span
                key={index}
                style={{
                  display: "inline-block",
                  width: "24px",
                  height: "24px",
                }}
                mix={rating.item({ index })}
              >
                <button
                  id={`ergo-rate-${index}`}
                  mix={rating.radio(String(index))}
                >
                  {index}
                </button>
              </span>
            ))}
            <rating.FormInput />
          </div>
          <button id="ergo-radio-submit" type="submit">
            Submit radios
          </button>
          <button id="ergo-radio-reset" type="reset">
            Reset radios
          </button>
        </form>
        <output id="ergo-radio-output">{radioSubmitted}</output>

        <nav mix={nav}>
          <ul mix={nav.list()}>
            <li mix={nav.item("components")}>
              <button
                id="ergo-nav-trigger"
                mix={nav.item("components").trigger()}
              >
                Components
              </button>
              <div id="ergo-nav-content" mix={nav.item("components").content()}>
                <nav.Context item="components">
                  <NestedNavSubmenu />
                </nav.Context>
              </div>
            </li>
          </ul>
        </nav>

        <div mix={editorField}>
          <editorField.Context>
            <label id="ergo-tm-label" mix={editorField.label()}>
              Notes
            </label>
            <textarea
              id="ergo-tm-textarea"
              mix={editorMenu.editor(textFieldAdapter)}
            />
          </editorField.Context>
        </div>
        <div id="ergo-tm-content" mix={editorContent}>
          <div mix={editorMenu.list()}>
            {editorContent.state.items.map((entry) => (
              <div
                key={entry.value}
                id={`ergo-tm-item-${entry.value}`}
                mix={editorMenu.item({
                  value: entry.value,
                  label: entry.label,
                })}
              >
                {entry.label}
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }
}

function App(handle: Handle) {
  const progress = createProgress(handle, { value: 25 })
  const styled = createStyled(handle)
  let showMountTest = true
  const search = createSearchField(handle)
  const asyncButton = createButton(handle, {
    action: () => {
      perfState.buttonClicks++
      return new Promise<void>((resolve) => {
        perfState.resolvePending = resolve
      })
    },
  })
  const sw = createSwitch(handle)
  const tabs = createTabs(handle, { defaultValue: "overview" })
  const members = tabs.tab("members")
  let dialogSaved = 0
  let dialogDraft = "report.pdf"
  const dialogInput = createInput(handle, {
    value: dialogDraft,
    onValueChange(next) {
      if (next.includes("!")) {
        return
      }
      dialogDraft = next
      handle.update()
    },
  })
  const inlineSearch = createSearchField({
    id: handle.id,
    signal: handle.signal,
  })
  const dialog = createDialog({ id: handle.id, signal: handle.signal })
  const content = dialog.content()
  content.subscribe(handle)
  const trigger = dialog.trigger()
  trigger.subscribe(handle)

  return () => {
    dialogInput.setOptions({ value: dialogDraft })
    const clear = search.clear()
    return (
      <main>
        <section id="search-demo">
          <input id="search-input" mix={search.input()} placeholder="Search" />
          {clear.present ? (
            <button id="search-clear" mix={clear}>
              Clear
            </button>
          ) : null}
        </section>

        <section id="inline-search-demo">
          <input
            id="inline-search-input"
            mix={inlineSearch.input()}
            placeholder="Inline search"
          />
          <button
            id="inline-search-clear"
            mix={[css({ display: "inline-flex" }), inlineSearch.clear()]}
          >
            Clear
          </button>
        </section>

        <section id="button-demo">
          <button
            id="async-button"
            mix={[css({ padding: "4px 8px" }), asyncButton]}
          >
            Save
          </button>
        </section>

        <section id="switch-demo">
          <button id="demo-switch" aria-label="Deploy alerts" mix={sw}>
            <span mix={sw.thumb()} />
          </button>
        </section>

        <section id="tabs-demo">
          <div mix={tabs}>
            <div mix={tabs.list()} aria-label="Settings sections">
              <button id="tab-overview" mix={tabs.tab("overview")}>
                Overview
              </button>
              <button id="tab-members" mix={members}>
                {members.state.selected ? "Members (current)" : "Members"}
              </button>
              <button id="tab-billing" mix={tabs.tab("billing")}>
                Billing
              </button>
            </div>
            <div id="panel-overview" mix={tabs.panel("overview")}>
              Overview content
            </div>
            <div id="panel-members" mix={tabs.panel("members")}>
              Members content
            </div>
            <div id="panel-billing" mix={tabs.panel("billing")}>
              Billing content
            </div>
          </div>
        </section>

        <section id="dialog-demo">
          <button mix={trigger}>Open dialog</button>
          <output id="dialog-saved">{dialogSaved}</output>
          {content.present ? (
            <>
              <div id="dialog-backdrop" mix={dialog.backdrop()} />
              <div id="dialog-content" mix={content}>
                <h2 id="dialog-title" mix={dialog.title()}>
                  Delete project
                </h2>
                <p id="dialog-desc" mix={dialog.description()}>
                  This cannot be undone.
                </p>
                <input id="dialog-input" mix={dialogInput.root()} />
                <button
                  id="dialog-reset-input"
                  mix={on("click", () => {
                    dialogDraft = "reset.pdf"
                    handle.update()
                  })}
                >
                  Reset input
                </button>
                <button
                  id="dialog-prevent"
                  mix={[
                    dialog.close(),
                    on("click", (event) => {
                      event.preventDefault()
                    }),
                  ]}
                >
                  Stay
                </button>
                <button
                  id="dialog-save"
                  mix={[
                    dialog.close(),
                    on("click", () => {
                      dialogSaved++
                      handle.update()
                    }),
                  ]}
                >
                  Save
                </button>
                <button id="dialog-close" mix={dialog.close()}>
                  Cancel
                </button>
              </div>
            </>
          ) : null}
        </section>

        <section id="mount-toggle">
          <button
            id="toggle-perf-menu"
            mix={on("click", () => {
              showMountTest = !showMountTest
              handle.update()
            })}
          >
            Toggle perf menu
          </button>
          {showMountTest ? <PerfMenu /> : null}
        </section>

        <div
          id="primitive-style"
          style={{ color: "red" }}
          mix={styled.root()}
        />
        <div
          id="styled"
          style={
            '--example: "a;b"; background-image: url("data:image/gif;base64,R0lGODlhAQABAAAAACw="); color: red'
          }
          mix={progress.root()}
        />
        <Controlled />
        <OwnedState />
        <BoundSearch />
        <BoundRating />
        <BoundForm />
        <PerfTabs />
        <Records />
        <Selection />
        <Highlight />
        <Bindings />
        <Live />
        <Swap />
        <Related />
        <Counter bound={true} />
        <Counter bound={false} />
        <RepeatedRows />
        <PassiveReads />
        <CallbackRead />
        <Mixed />
        <ControlledRead />
        <ControlledDialog />
        <OptionWrite mounted={true} />
        <OptionWrite mounted={false} />
        <Slides />
        <TokenEditor />
        <PreferencesDemo />
        <OverlayDemo />
        <AutoHideVisibilityDemo />
        <SharedPartMountDemo />
        <ContextProvidersDemo />
        <UnconditionalPopupsDemo />
        <FormInputAndToolbarAutoDemo />
        <ErgonomicsFiveDemo />
        <LifecycleHelpers />
      </main>
    )
  }
}

function countSubscriptions(instance: PrimitiveInstance) {
  let subscriptions = 0
  const subscribe = instance.subscribe
  instance.subscribe = (listener) => {
    subscriptions++
    const stop = subscribe(listener)
    return () => {
      subscriptions--
      stop()
    }
  }
  return () => subscriptions
}

async function abortOwner() {
  const owner = new AbortController()
  const child = new AbortController()
  let ownerUpdates = 0
  let childUpdates = 0
  let changes = 0
  let cleaned = false
  const rows = definePrimitive({
    name: "rows",
    state: () => ({ count: 0 }),
    api({ store, onDestroy }) {
      onDestroy(() => {
        store.set({ count: 0 })
        cleaned = true
      })
      return { set: (count: number) => store.set({ count }) }
    },
    slots: (slot) => ({
      row: slot<{ value: string }, { count: number }>({
        props: { value: "string" },
        state: (state) => state,
      }),
    }),
  })
  const createRows = bindPrimitive(rows)
  const model = createRows({
    signal: owner.signal,
    async update() {
      ownerUpdates++
      return owner.signal
    },
  })
  const tasks: Parameters<Handle["queueTask"]>[0][] = []
  const handle = {
    signal: child.signal,
    async update() {
      childUpdates++
      return child.signal
    },
    queueTask(task: Parameters<Handle["queueTask"]>[0]) {
      tasks.push(task)
    },
  }
  let late = 0
  const stop = model.instance.subscribe(() => {
    if (owner.signal.aborted) {
      return
    }
    if (++changes === 1) {
      const stopLate = model.instance.subscribe(() => {
        if (!owner.signal.aborted) {
          late++
        }
      })
      owner.signal.addEventListener("abort", stopLate, { once: true })
    }
  })
  owner.signal.addEventListener("abort", stop, { once: true })
  const subscriptions = countSubscriptions(model.instance)
  model.row("a").subscribe(handle)
  model.row("b").subscribe(handle)
  for (const task of tasks) {
    task(child.signal)
  }
  const active = subscriptions()
  model.api.set(1)
  model.api.set(2)
  await Promise.resolve()
  model.api.set(3)
  owner.abort()
  await Promise.resolve()
  return {
    active,
    remaining: subscriptions(),
    ownerUpdates,
    childUpdates,
    changes,
    late,
    cleaned,
  }
}

function abortDuringNotification() {
  const owner = new AbortController()
  let changes = 0
  const model = createRowCounter(owner, { update: "Add" })
  const abort = model.instance.subscribe(() => owner.abort())
  owner.signal.addEventListener("abort", abort, { once: true })
  const stop = model.instance.subscribe(() => changes++)
  owner.signal.addEventListener("abort", stop, { once: true })
  model.api.increment()
  return { aborted: owner.signal.aborted, changes }
}

function retainPart(ownerFirst = false) {
  const controller = new AbortController()
  const lifetime = new AbortController()
  const render = new AbortController()
  const toggle = createToggle({ signal: controller.signal })
  const root = toggle.root()
  const subscriptions = countSubscriptions(toggle.instance)
  const tasks: Parameters<Handle["queueTask"]>[0][] = []
  const child = {
    signal: lifetime.signal,
    update: async () => render.signal,
    queueTask(task: Parameters<Handle["queueTask"]>[0]) {
      tasks.push(task)
    },
  }
  root.subscribe(child, "pressed")
  root.subscribe(child, "pressed")
  const bound = toggle.root()
  bound.subscribe(child)
  const dynamic = toggle.root()
  for (const task of tasks.splice(0)) {
    task(render.signal)
  }
  const active = subscriptions()
  render.abort()
  const afterRender = subscriptions()
  if (ownerFirst) {
    controller.abort()
  } else {
    lifetime.abort()
  }
  return {
    root,
    bound,
    dynamic,
    child: new WeakRef(child),
    active,
    afterRender,
    remaining: subscriptions(),
  }
}

function retainInstance(withOptions = false) {
  const controller = new AbortController()
  const owner = {
    signal: controller.signal,
    update: async () => controller.signal,
    queueTask() {},
  }
  const search = createSearchField(owner, {})
  if (withOptions) {
    search.setOptions({ defaultValue: "updated" })
  }
  void search.state
  controller.abort()
  return { instance: search.instance, owner: new WeakRef(owner) }
}

const agent = createAgent()
Object.assign(window, {
  __REMIX_UI_SDK__: {
    agent,
    abortOwner,
    abortDuringNotification,
    globalPref,
    localPref,
    hostConfirm,
    hostToast,
    perfState,
    helperState,
    part: retainPart(),
    ownerFirst: retainPart(true),
    retained: retainInstance(),
    controlled: retainInstance(true),
  },
})

const container = document.getElementById("app")!
createRoot(container).render(
  <>
    <App />
    <SiblingWrite />
    <DynamicRow />
    <DynamicRow conditional />
    <DynamicRow conditional reverse />
  </>
)
