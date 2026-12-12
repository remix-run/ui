import { createRoot, css, on, type Handle } from "@remix-run/component"
import { createFocusRecovery, definePrimitive } from "@ui-sdk/core"
import { createPrimitive, usePart } from "../src/primitive.ts"
import { createAgent } from "../src/agent.ts"
import { button } from "../src/button.ts"
import { createSwitch } from "../src/switch.ts"
import { createCarousel } from "../src/carousel.ts"
import { createTabs } from "../src/tabs.ts"
import { createMenu } from "../src/menu.ts"
import { createDialog } from "../src/dialog.ts"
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

const perfState = {
  tabsOwnerRenders: 0,
  menuOwnerRenders: 0,
  buttonClicks: 0,
  lastMenuItem: "",
  resolvePending: null as null | (() => void),
}

function PerfTabs(handle: Handle) {
  const items = Array.from({ length: 500 }, (_, i) => `tab-${i}`)
  const tabs = createTabs(handle, { defaultValue: "tab-0" })
  const { root, list, tab, panel } = tabs.mix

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

function PerfMenu(handle: Handle) {
  const items = Array.from({ length: 500 }, (_, i) => `item-${i}`)
  const menu = createMenu(handle, { onPresent: () => handle.update() })
  const { trigger, content, item } = menu.mix

  return () => {
    perfState.menuOwnerRenders++
    return (
      <section id="perf-menu">
        <button id="perf-menu-trigger" mix={trigger()}>
          Open 500-item menu
        </button>
        {menu.open ? (
          <div id="perf-menu-content" mix={content()}>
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

function Slides(handle: Handle) {
  const slides = createCarousel(handle)
  const first = usePart(handle, slides, "item", {}, (state) => state.index)
  return () => (
    <div aria-label="Slides" mix={slides.mix.root()}>
      <div mix={slides.mix.viewport()}>
        <div mix={slides.mix.content()}>
          <div mix={first.mix}>Slide {first.value + 1}</div>
          <div mix={slides.mix.item()}>Slide 2</div>
        </div>
      </div>
    </div>
  )
}

function App(handle: Handle) {
  let showMountTest = true
  const search = createPrimitive(handle, searchField, {
    onPresent: () => handle.update(),
  })
  const sw = createSwitch(handle)
  const tabs = createTabs(handle, { defaultValue: "overview" })
  const members = usePart(
    handle,
    tabs,
    "tab",
    { value: "members" },
    (state) => state.selected
  )
  const dialog = createDialog(handle, { onPresent: () => handle.update() })

  return () => (
    <main>
      <section id="search-demo">
        <input
          id="search-input"
          mix={search.mix.input()}
          placeholder="Search"
        />
        {search.clear.present ? (
          <button id="search-clear" mix={search.mix.clear()}>
            Clear
          </button>
        ) : null}
      </section>

      <section id="button-demo">
        <button
          id="async-button"
          mix={[
            css({ padding: "4px 8px" }),
            button({
              action: () => {
                perfState.buttonClicks++
                return new Promise<void>((resolve) => {
                  perfState.resolvePending = resolve
                })
              },
            }),
          ]}
        >
          Save
        </button>
      </section>

      <section id="switch-demo">
        <button id="demo-switch" aria-label="Deploy alerts" mix={sw.mix.root()}>
          <span mix={sw.mix.thumb()} />
        </button>
      </section>

      <section id="tabs-demo">
        <div mix={tabs.mix.root()}>
          <div mix={tabs.mix.list()} aria-label="Settings sections">
            <button id="tab-overview" mix={tabs.mix.tab("overview")}>
              Overview
            </button>
            <button id="tab-members" mix={members.mix}>
              {members.value ? "Members (current)" : "Members"}
            </button>
            <button id="tab-billing" mix={tabs.mix.tab("billing")}>
              Billing
            </button>
          </div>
          <div id="panel-overview" mix={tabs.mix.panel("overview")}>
            Overview content
          </div>
          <div id="panel-members" mix={tabs.mix.panel("members")}>
            Members content
          </div>
          <div id="panel-billing" mix={tabs.mix.panel("billing")}>
            Billing content
          </div>
        </div>
      </section>

      <section id="dialog-demo">
        <button id="dialog-open" mix={dialog.mix.trigger()}>
          Open dialog
        </button>
        {dialog.open ? (
          <>
            <div id="dialog-backdrop" mix={dialog.mix.backdrop()} />
            <div id="dialog-content" mix={dialog.mix.content()}>
              <h2 id="dialog-title" mix={dialog.mix.title()}>
                Delete project
              </h2>
              <p id="dialog-desc" mix={dialog.mix.description()}>
                This cannot be undone.
              </p>
              <button id="dialog-close" mix={dialog.mix.close()}>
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

      <PerfTabs />
      <Slides />
      <LifecycleHelpers />
    </main>
  )
}

const agent = createAgent()
;(window as any).__REMIX_UI_SDK__ = {
  agent,
  perfState,
  helperState,
}

const container = document.getElementById("app")!
createRoot(container).render(<App />)
