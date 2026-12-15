import { Check } from "lucide"
import { getLog } from "../../../shared/remix/log"
import { createListbox } from "@ui-sdk/remix/listbox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

const timezones = Array.from({ length: 27 }, (_, index) => {
  const offset = index - 12
  const label = `UTC${offset < 0 ? "−" : "+"}${String(Math.abs(offset)).padStart(2, "0")}:00`
  return { value: `utc${offset}`, label }
})
function Example(handle: Handle) {
  const log = getLog(handle)
  const listbox = createListbox(handle, {
    defaultValue: "utc9",
    onHighlight: (value, details) =>
      value &&
      log(
        `Focused ${timezones[details.index].label} (${details.index + 1} of ${timezones.length})`
      ),
  })
  return () => (
    <div aria-label="Time zone" mix={listbox}>
      {timezones.map((zone, index) => {
        const option = listbox.item({ value: zone.value, index })
        return (
          <div key={zone.value} mix={option}>
            {zone.label}
            <span mix={option.indicator()}>
              <Icon icon={Check} />
            </span>
          </div>
        )
      })}
    </div>
  )
}

export { Example }
