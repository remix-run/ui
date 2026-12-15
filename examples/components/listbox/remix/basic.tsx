import { Check } from "lucide"
import { createField } from "@ui-sdk/remix/field"
import { createListbox } from "@ui-sdk/remix/listbox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

const topics = [
  { value: "comments", label: "Comments" },
  { value: "mentions", label: "Mentions" },
  { value: "reactions", label: "Reactions" },
  { value: "sign-ins", label: "New sign-ins" },
  { value: "billing", label: "Billing" },
]
function Example(handle: Handle) {
  const field = createField(handle)
  const listbox = createListbox(handle, {
    multiple: true,
    activation: "automatic",
    defaultValue: ["mentions"],
  })
  return () => (
    <div mix={field}>
      <field.Context>
        <label mix={field.label()}>Email me about</label>
        <div mix={listbox}>
          {topics.map((topic) => {
            const option = listbox.item({ value: topic.value })
            return (
              <div key={topic.value} mix={option}>
                {topic.label}
                <span mix={option.indicator()}>
                  <Icon icon={Check} />
                </span>
              </div>
            )
          })}
        </div>
        <p mix={field.description()}>
          Hold Shift to select a range, or Ctrl or ⌘ to add one.
        </p>
      </field.Context>
    </div>
  )
}

export { Example }
