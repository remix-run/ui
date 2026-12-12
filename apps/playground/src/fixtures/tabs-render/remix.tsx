import { createRoot, type Handle } from "@remix-run/component"
import { createTabs } from "@ui-sdk/remix/tabs"
import { tabsOptions } from "tests/fixtures/page.ts"

function Fixture(handle: Handle) {
  let action = ""
  let reason = ""
  const { activation } = tabsOptions()
  const tabs = createTabs(handle, {
    defaultValue: "overview",
    activation,
    onChange: () => handle.update(),
    onValueChange(value, details) {
      action = value ?? ""
      reason = details.reason
    },
  })
  return () => (
    <div class="fixture">
      <button>Before</button>
      <div class="tabs" mix={tabs.mix.root()}>
        <div class="tablist" aria-label="Project" mix={tabs.mix.list()}>
          <a class="tab" href="#overview" mix={tabs.mix.tab("overview")}>
            Overview
          </a>
          <a class="tab" href="#activity" mix={tabs.mix.tab("activity")}>
            Activity
          </a>
          <button class="tab" mix={tabs.mix.tab("watched")}>
            Watched
            {tabs.tab("watched").selected && <span aria-hidden="true"> •</span>}
          </button>
          <button
            class={`tab ${tabs.tab("plain").selected ? "is-selected" : "is-unselected"}`}
            mix={tabs.mix.tab("plain")}
          >
            Plain
          </button>
        </div>
        {["overview", "activity", "watched", "plain"].map((value) =>
          tabs.panel(value).present ? (
            <div key={value} class="panel" mix={tabs.mix.panel(value)}>
              The {value} panel.
            </div>
          ) : null
        )}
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

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
