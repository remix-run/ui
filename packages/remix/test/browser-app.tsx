import { createRoot, css, on, type Handle } from "@remix-run/component"
import { createFocusRecovery, definePrimitive } from "@ui-sdk/core"
import { createMixins } from "../src/primitive.ts"
import { createAgent } from "../src/agent.ts"
import * as button from "../src/button.ts"
import * as switchControl from "../src/switch.ts"
import * as tabs from "../src/tabs.ts"
import * as menu from "../src/menu.ts"
import * as dialog from "../src/dialog.ts"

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

const perfState = {
  tabsOwnerRenders: 0,
  menuOwnerRenders: 0,
  buttonClicks: 0,
  lastMenuItem: "",
  resolvePending: null as null | (() => void),
}

function PerfTabs() {
  const items = Array.from({ length: 500 }, (_, i) => `tab-${i}`)
  return () => {
    perfState.tabsOwnerRenders++
    return (
      <section id="perf-tabs">
        <tabs.Context defaultValue="tab-0">
          <div mix={tabs.root()}>
            <div mix={tabs.list()}>
              {items.map((value) => (
                <button key={value} mix={tabs.tab({ value })}>
                  {value}
                </button>
              ))}
            </div>
            {items.map((value) => (
              <div key={value} mix={tabs.panel({ value })}>
                Panel {value}
              </div>
            ))}
          </div>
        </tabs.Context>
      </section>
    )
  }
}

function PerfMenu() {
  const items = Array.from({ length: 500 }, (_, i) => `item-${i}`)
  return () => {
    perfState.menuOwnerRenders++
    return (
      <section id="perf-menu">
        <menu.Context>
          <button id="perf-menu-trigger" mix={menu.trigger()}>
            Open 500-item menu
          </button>
          <menu.Present slot="content">
            <div id="perf-menu-content" mix={menu.content()}>
              {items.map((value) => (
                <div
                  key={value}
                  mix={menu.item({
                    value,
                    onSelect: () => {
                      perfState.lastMenuItem = value
                    },
                  })}
                >
                  {value}
                </div>
              ))}
            </div>
          </menu.Present>
        </menu.Context>
      </section>
    )
  }
}

function App(handle: Handle) {
  let showMountTest = true

  return () => (
    <main>
      <section id="search-demo">
        <search.Context>
          <input id="search-input" mix={search.input()} placeholder="Search" />
          <search.Present slot="clear">
            <button id="search-clear" mix={search.clear()}>
              Clear
            </button>
          </search.Present>
        </search.Context>
      </section>

      <section id="button-demo">
        <button
          id="async-button"
          mix={[
            css({ padding: "4px 8px" }),
            button.root({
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
        <switchControl.Context>
          <button
            id="demo-switch"
            aria-label="Deploy alerts"
            mix={switchControl.root()}
          >
            <span mix={switchControl.thumb()} />
          </button>
        </switchControl.Context>
      </section>

      <section id="tabs-demo">
        <tabs.Context defaultValue="overview">
          <div mix={tabs.root()}>
            <div mix={tabs.list()} aria-label="Settings sections">
              <button id="tab-overview" mix={tabs.tab({ value: "overview" })}>
                Overview
              </button>
              <button id="tab-members" mix={tabs.tab({ value: "members" })}>
                Members
              </button>
              <button id="tab-billing" mix={tabs.tab({ value: "billing" })}>
                Billing
              </button>
            </div>
            <div id="panel-overview" mix={tabs.panel({ value: "overview" })}>
              Overview content
            </div>
            <div id="panel-members" mix={tabs.panel({ value: "members" })}>
              Members content
            </div>
            <div id="panel-billing" mix={tabs.panel({ value: "billing" })}>
              Billing content
            </div>
          </div>
        </tabs.Context>
      </section>

      <section id="dialog-demo">
        <dialog.Context>
          <button id="dialog-open" mix={dialog.trigger()}>
            Open dialog
          </button>
          <dialog.Present slot="backdrop">
            <div id="dialog-backdrop" mix={dialog.backdrop()} />
          </dialog.Present>
          <dialog.Present slot="content">
            <div id="dialog-content" mix={dialog.content()}>
              <h2 id="dialog-title" mix={dialog.title()}>
                Delete project
              </h2>
              <p id="dialog-desc" mix={dialog.description()}>
                This cannot be undone.
              </p>
              <button id="dialog-close" mix={dialog.close()}>
                Cancel
              </button>
            </div>
          </dialog.Present>
        </dialog.Context>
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
    </main>
  )
}

const agent = createAgent()
;(window as any).__REMIX_UI_SDK__ = {
  agent,
  perfState,
}

const container = document.getElementById("app")!
createRoot(container).render(<App />)
