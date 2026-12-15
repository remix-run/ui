import { ChevronDown } from "lucide"
import { createAccordion } from "@ui-sdk/remix/accordion"
import { Icon } from "../../../shared/remix/icon"
import { createField } from "@ui-sdk/remix/field"
import { createTextarea } from "@ui-sdk/remix/textarea"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const accordion = createAccordion(handle, {
    defaultValue: ["reply"],
  })
  const field = createField(handle)
  const textarea = createTextarea(handle)
  return () => {
    const reply = accordion.item({ value: "reply" })
    const accordionPanel = reply.panel({ keepMounted: true })
    const formatting = accordion.item({ value: "formatting" })
    const formattingPanel = formatting.panel()
    return (
      <div mix={accordion}>
        <div mix={reply}>
          <h3 mix={reply.header()}>
            <button mix={reply.trigger()}>
              Reply to this thread
              <Icon icon={ChevronDown} />
            </button>
          </h3>
          {accordionPanel.present ? (
            <div mix={accordionPanel}>
              <div mix={field}>
                <field.Context>
                  <label mix={field.label()}>Message</label>
                  <textarea
                    rows={3}
                    placeholder="Write a reply…"
                    mix={textarea}
                  />
                </field.Context>
              </div>
            </div>
          ) : null}
        </div>
        <div mix={formatting}>
          <h3 mix={formatting.header()}>
            <button mix={formatting.trigger()}>
              Formatting
              <Icon icon={ChevronDown} />
            </button>
          </h3>
          {formattingPanel.present ? (
            <div mix={formattingPanel}>
              <p>
                Use **bold**, _italics_ and `code`. Links paste as previews.
              </p>
            </div>
          ) : null}
        </div>
      </div>
    )
  }
}

export { Example }
