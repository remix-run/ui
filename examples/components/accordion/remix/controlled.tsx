import { createAccordionController } from "@ui-sdk/core/accordion"
import { ChevronDown } from "lucide"
import { createAccordion } from "@ui-sdk/remix/accordion"
import { Icon } from "../../../shared/remix/icon"
import { on, type Handle } from "@remix-run/component"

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
  const accordion = createAccordionController()
  let value = ["account"]
  function setValue(next: typeof value) {
    value = next
    update()
  }
  const accordionPartsOptions = () =>
    ({
      multiple: true,
      value,
      onValueChange: setValue,
      controller: accordion,
    }) satisfies NonNullable<Parameters<typeof createAccordion>[1]>
  const accordionParts = createAccordion(handle, {
    ...accordionPartsOptions(),
    onChange: () => handle.update(),
  })
  function update() {
    accordionParts.instance.setOptions({
      ...accordionPartsOptions(),
      id: accordionParts.instance.id,
    })
    handle.update()
  }
  return () => (
    <div>
      <div data-slot="controls">
        <button
          type="button"
          mix={on("click", () => {
            accordion.open("security")
          })}
        >
          Review security
        </button>
      </div>
      <div mix={accordionParts.mix.root()}>
        {items.map((item) => (
          <div
            key={item.value}
            mix={accordionParts.mix.item({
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
            })}
          >
            <h3 mix={accordionParts.mix.header({ value: item.value })}>
              <button mix={accordionParts.mix.trigger({ value: item.value })}>
                {item.label}
                <Icon icon={ChevronDown} />
              </button>
            </h3>
            {accordionParts.panel({ value: item.value }).present ? (
              <div mix={accordionParts.mix.panel({ value: item.value })}>
                {item.content}
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  )
}

export { Example }
