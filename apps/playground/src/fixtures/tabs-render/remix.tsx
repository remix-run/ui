import { createRoot, type Handle } from "remix/component"
import { createTabs } from "@ui-sdk/remix/tabs"
import { tabsOptions } from "tests/fixtures/page.ts"

function Fixture(handle: Handle) {
  let action = ""
  let reason = ""
  const { activation } = tabsOptions()
  const tabs = createTabs(handle, {
    defaultValue: "overview",
    activation,
    onValueChange(value, details) {
      action = value ?? ""
      reason = details.reason
    },
  })
  return () => {
    const tabsTab = tabs.tab("watched")
    const tabsTab2 = tabs.tab("plain")
    return (
      <div class="fixture">
        <button>Before</button>
        <div class="tabs" mix={tabs.root()}>
          <div class="tablist" aria-label="Project" mix={tabs.list()}>
            <a class="tab" href="#overview" mix={tabs.tab("overview")}>
              Overview
            </a>
            <a class="tab" href="#activity" mix={tabs.tab("activity")}>
              Activity
            </a>
            <button class="tab" mix={tabsTab}>
              Watched
              {tabsTab.state.selected && <span aria-hidden="true"> •</span>}
            </button>
            <button
              class={`tab ${tabsTab2.state.selected ? "is-selected" : "is-unselected"}`}
              mix={tabsTab2}
            >
              Plain
            </button>
          </div>
          {["overview", "activity", "watched", "plain"].map((value) => {
            const tabsPanel = tabs.panel(value)
            return tabsPanel.present ? (
              <div key={value} class="panel" mix={tabsPanel}>
                The {value} panel.
              </div>
            ) : null
          })}
        </div>
        <button>After</button>
        <output role="status" aria-label="Last action">
          {action}
        </output>
        <output role="status" aria-label="Reason">
          {reason}
        </output>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
