import { createRoot, on, type Handle } from "remix/component"
import {
  createAccordion,
  createAccordionController,
} from "@ui-sdk/remix/accordion"
import { accordionFixture, describeValue } from "tests/fixtures/accordion.ts"
import { accordionOptions } from "tests/fixtures/page.ts"

function Fixture(handle: Handle) {
  const controller = createAccordionController()
  let action = ""
  let complete = ""
  let warrantyEnabled = false
  const { cancel, ...options } = accordionOptions()
  const accordion = createAccordion(handle, {
    controller,
    ...options,
    onValueChange(value, details) {
      if (
        cancel &&
        value.includes(cancel) &&
        !controller.getValue().includes(cancel)
      ) {
        return details.cancel()
      }
      action = describeValue(value)
      handle.update()
    },
  })
  const { root, item } = accordion

  return () => (
    <div class="fixture">
      <button>Before</button>
      <div class="accordion" mix={root()}>
        {accordionFixture.items.map((entry) => {
          const part = item(entry.value, {
            disabled: entry.disabled && !warrantyEnabled,
            onOpenChangeComplete: (open) => {
              complete = `${entry.value} ${open ? "open" : "closed"}`
              handle.update()
            },
          })
          const panel = part.panel()
          return (
            <div key={entry.value} class="accordion-item" mix={part}>
              <h3 class="accordion-header" mix={part.header()}>
                <button class="accordion-trigger" mix={part.trigger()}>
                  {entry.label}
                </button>
              </h3>
              {panel.present ? (
                <div class="accordion-panel" mix={panel}>
                  {entry.content}
                  {entry.field && (
                    <label>
                      {" "}
                      {entry.field} <input />
                    </label>
                  )}
                  {entry.close && (
                    <button
                      mix={on("click", () => {
                        controller.close(entry.value)
                      })}
                    >
                      {entry.close}
                    </button>
                  )}
                </div>
              ) : null}
            </div>
          )
        })}
      </div>
      <button>After</button>
      <output role="status" aria-label="Last action">
        {action}
      </output>
      <output aria-label="Last completed">{complete}</output>
      <button
        mix={on("click", () => {
          controller.open("support")
        })}
      >
        Show support
      </button>
      <button
        mix={on("click", () => {
          warrantyEnabled = !warrantyEnabled
          handle.update()
        })}
      >
        Toggle warranty
      </button>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
