import { createRoot, on, type Handle } from "@remix-run/component"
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
    onPresent: () => handle.update(),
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
  const { root, item, header, trigger, panel } = accordion.mix

  return () => (
    <div class="fixture">
      <button>Before</button>
      <div class="accordion" mix={root()}>
        {accordionFixture.items.map((entry) => (
          <div
            key={entry.value}
            class="accordion-item"
            mix={item(entry.value, {
              disabled: entry.disabled && !warrantyEnabled,
              onOpenChangeComplete: (open) => {
                complete = `${entry.value} ${open ? "open" : "closed"}`
                handle.update()
              },
            })}
          >
            <h3 class="accordion-header" mix={header(entry.value)}>
              <button class="accordion-trigger" mix={trigger(entry.value)}>
                {entry.label}
              </button>
            </h3>
            {accordion.panel(entry.value).present ? (
              <div class="accordion-panel" mix={panel(entry.value)}>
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
        ))}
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
