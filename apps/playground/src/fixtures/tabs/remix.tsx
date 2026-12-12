import { createRoot, on, type Handle } from "@remix-run/component"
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
    onPresent: () => handle.update(),
    onValueChange(value, details) {
      if (value === cancel) {
        return details.cancel()
      }
      action = value ?? ""
      handle.update()
    },
  })
  const { root, list, tab, panel, indicator } = tabs.mix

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
        {tabsFixture.tabs.map((item) =>
          tabs.panel(item.value, { keepMounted }).present ? (
            <div
              key={item.value}
              class="panel"
              mix={panel(item.value, { keepMounted })}
            >
              {item.content}
              {item.field && (
                <label>
                  {" "}
                  {item.field} <input type="password" />
                </label>
              )}
            </div>
          ) : null
        )}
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
