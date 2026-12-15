import { createRoot, on, type Handle } from "remix/component"
import {
  createCollapsible,
  createCollapsibleController,
} from "@ui-sdk/remix/collapsible"
import { collapsibleFixture as fixture } from "tests/fixtures/collapsible.ts"
import { collapsibleOptions } from "tests/fixtures/page.ts"

function Fixture(handle: Handle) {
  const controller = createCollapsibleController()
  let action = ""
  let reason = ""
  let source = ""
  let complete = ""
  const { cancel, keepMounted, hiddenUntilFound, ...options } =
    collapsibleOptions()
  const collapsible = createCollapsible(handle, {
    controller,
    ...options,
    onOpenChange(open, details) {
      if (cancel === (open ? "open" : "close")) {
        return details.cancel()
      }
      action = open ? "open" : "closed"
      reason = details.reason
      source = details.source
      handle.update()
    },
    onOpenChangeComplete(open) {
      complete = open ? "open" : "closed"
      handle.update()
    },
  })
  const { root, trigger } = collapsible
  const panelProps = { keepMounted, hiddenUntilFound }

  return () => {
    const content = collapsible.panel(panelProps)
    return (
      <div class="fixture">
        <button>Before</button>
        <div class="collapsible" mix={root()}>
          <button class="collapsible-trigger" mix={trigger()}>
            {fixture.trigger}
          </button>
          {content.present ? (
            <div class="collapsible-panel" mix={content}>
              <p>{fixture.content}</p>
              <label>
                {fixture.field} <input />
              </label>
              <button
                mix={on("click", () => {
                  controller.close()
                })}
              >
                {fixture.close}
              </button>
            </div>
          ) : null}
        </div>
        <button>After</button>
        <output role="status" aria-label="Last action">
          {action}
        </output>
        <output aria-label="Last reason">{reason}</output>
        <output aria-label="Last source">{source}</output>
        <output aria-label="Last completed">{complete}</output>
        <button
          mix={on("click", () => {
            controller.toggle()
          })}
        >
          {fixture.controller}
        </button>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
