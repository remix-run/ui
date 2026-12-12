import { Check } from "lucide"
import { useLog } from "../../../shared/remix/log"
import { createListbox } from "@ui-sdk/remix/listbox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

const timezones = Array.from({ length: 27 }, (_, index) => {
  const offset = index - 12
  const label = `UTC${offset < 0 ? "−" : "+"}${String(Math.abs(offset)).padStart(2, "0")}:00`
  return { value: `utc${offset}`, label }
})
function Example(handle: Handle) {
  const log = useLog(handle)
  const listbox = createListbox(handle, {
    defaultValue: "utc9",
    onHighlight: (value, details) =>
      value &&
      log(
        `Focused ${timezones[details.index].label} (${details.index + 1} of ${timezones.length})`
      ),
    onChange: () => handle.update(),
  })
  return () => (
    <div aria-label="Time zone" mix={listbox.mix.root()}>
      {timezones.map((zone, index) => (
        <div
          key={zone.value}
          mix={listbox.mix.item({ value: zone.value, index })}
        >
          {zone.label}
          {listbox.itemIndicator({
            item: listbox.api.internal.keyOf(zone.value),
          }).present ? (
            <span
              mix={listbox.mix.itemIndicator({
                item: listbox.api.internal.keyOf(zone.value),
              })}
            >
              <Icon icon={Check} />
            </span>
          ) : null}
        </div>
      ))}
    </div>
  )
}

export { Example }
