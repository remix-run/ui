import { ChevronDown } from "lucide"
import { createAccordion } from "@ui-sdk/remix/accordion"
import { Icon } from "../../../shared/remix/icon"
import { createField } from "@ui-sdk/remix/field"
import { createTextarea } from "@ui-sdk/remix/textarea"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const accordion = createAccordion(handle, {
    defaultValue: ["reply"],
    onChange: () => handle.update(),
  })
  const field = createField(handle)
  const textarea = createTextarea(handle, { onChange: () => handle.update() })
  return () => (
    <div mix={accordion.mix.root()}>
      <div mix={accordion.mix.item({ value: "reply" })}>
        <h3 mix={accordion.mix.header({ value: "reply" })}>
          <button mix={accordion.mix.trigger({ value: "reply" })}>
            Reply to this thread
            <Icon icon={ChevronDown} />
          </button>
        </h3>
        {accordion.panel({ value: "reply", keepMounted: true }).present ? (
          <div mix={accordion.mix.panel({ value: "reply", keepMounted: true })}>
            <div mix={field.mix.root()}>
              <label mix={field.mix.label()}>Message</label>
              <textarea
                rows={3}
                placeholder="Write a reply…"
                mix={[field.mix.control(), textarea.mix.root()]}
              />
            </div>
          </div>
        ) : null}
      </div>
      <div mix={accordion.mix.item({ value: "formatting" })}>
        <h3 mix={accordion.mix.header({ value: "formatting" })}>
          <button mix={accordion.mix.trigger({ value: "formatting" })}>
            Formatting
            <Icon icon={ChevronDown} />
          </button>
        </h3>
        {accordion.panel({ value: "formatting" }).present ? (
          <div mix={accordion.mix.panel({ value: "formatting" })}>
            <p>Use **bold**, _italics_ and `code`. Links paste as previews.</p>
          </div>
        ) : null}
      </div>
    </div>
  )
}

export { Example }
