import { ChevronDown } from "lucide"
import {
  createAccordion,
  createAccordionController,
} from "@ui-sdk/remix/accordion"
import { Icon } from "../../../shared/remix/icon"
import { on, type Handle } from "remix/component"

const items = [
  {
    value: "account",
    label: "Account",
    content: "Your name, email address and profile photo.",
  },
  {
    value: "security",
    label: "Security",
    content: "Your password, passkeys and two-factor authentication.",
  },
  {
    value: "sessions",
    label: "Sessions",
    content: "Devices signed in to your account in the last 30 days.",
  },
]
function Example(handle: Handle) {
  const controller = createAccordionController()
  let value = ["account"]

  const accordion = createAccordion(handle, {
    multiple: true,
    value,
    onValueChange: (next) => {
      value = next
      handle.update()
    },
    controller,
  })
  return () => {
    accordion.setOptions({ value })
    return (
      <div>
        <div data-slot="controls">
          <button
            type="button"
            mix={on("click", () => {
              controller.open("security")
            })}
          >
            Review security
          </button>
        </div>
        <div mix={accordion}>
          {items.map((item) => {
            const section = accordion.item({
              value: item.value,
              onOpenChange: (open, details) => {
                if (
                  !open &&
                  item.value === "security" &&
                  !window.confirm("Close the security settings?")
                ) {
                  details.cancel()
                }
              },
            })
            return (
              <div key={item.value} mix={section}>
                <h3 mix={section.header()}>
                  <button mix={section.trigger()}>
                    {item.label}
                    <Icon icon={ChevronDown} />
                  </button>
                </h3>
                <div mix={section.panel()}>{item.content}</div>
              </div>
            )
          })}
        </div>
      </div>
    )
  }
}

export { Example }
