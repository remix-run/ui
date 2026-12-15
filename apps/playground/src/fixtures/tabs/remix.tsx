import { createRoot, on, type Handle } from "remix/component"
import { createTabs, createTabsController } from "@ui-sdk/remix/tabs"
import { indicatorOptions, tabsOptions } from "tests/fixtures/page.ts"
import { tabsFixture } from "tests/fixtures/tabs.ts"

const controller = createTabsController()

function Fixture(handle: Handle) {
  let action = ""
  const { cancel, keepMounted, ...options } = tabsOptions()
  const indicatorProps = indicatorOptions()
  const tabs = createTabs(handle, {
    controller,
    ...options,
    onValueChange(value, details) {
      if (value === cancel) {
        return details.cancel()
      }
      action = value ?? ""
      handle.update()
    },
  })
  const { root, list, tab, indicator } = tabs

  return () => (
    <div class="fixture">
      <button>Before</button>
      <div class="tabs" mix={root()}>
        <div class="tablist" aria-label={tabsFixture.label} mix={list()}>
          {tabsFixture.tabs.map((item) => (
            <button
              key={item.value}
              class="tab"
              mix={tab(item.value, { disabled: item.disabled })}
            >
              {item.label}
            </button>
          ))}
          <span class="indicator" mix={indicator(indicatorProps)} />
        </div>
        {tabsFixture.tabs.map((item) => {
          const tabPanel = tabs.panel(item.value, { keepMounted })
          return tabPanel.present ? (
            <div key={item.value} class="panel" mix={tabPanel}>
              {item.content}
              {item.field && (
                <label>
                  {" "}
                  {item.field} <input type="password" />
                </label>
              )}
            </div>
          ) : null
        })}
      </div>
      <button>After</button>
      <output role="status" aria-label="Last action">
        {action}
      </output>
      <button
        mix={on("click", () => {
          controller.select("notifications")
        })}
      >
        Show notifications
      </button>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
