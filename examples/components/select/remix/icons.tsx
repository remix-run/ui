import { type Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
import {
  Check,
  ChevronDown,
  TextAlignCenter,
  TextAlignEnd,
  TextAlignStart,
} from "lucide"
import { Icon } from "../../../shared/remix/icon"

const alignments = [
  { value: "start", label: "Start", icon: TextAlignStart, mirror: true },
  { value: "center", label: "Center", icon: TextAlignCenter },
  { value: "end", label: "End", icon: TextAlignEnd, mirror: true },
]

function Example(handle: Handle) {
  const field = createField(handle)
  const select = createSelect(handle, {
    items: alignments,
    defaultValue: "start",
    onChange: () => handle.update(),
  })

  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Text alignment</label>
      <button mix={[field.mix.control(), select.mix.trigger()]}>
        {select.valueIcon.present && <span mix={select.mix.valueIcon()} />}
        <span mix={select.mix.value()}>{select.value.label}</span>
        <Icon icon={ChevronDown} />
      </button>
      {select.content.present && (
        <div mix={select.mix.content()}>
          {alignments.map((item) => (
            <div
              key={item.value}
              mix={select.mix.item({ value: item.value, label: item.label })}
            >
              <span
                mix={select.mix.itemIcon({
                  id: item.value,
                  item: item.value,
                  mirror: item.mirror,
                })}
              >
                <Icon icon={item.icon} />
              </span>
              {item.label}
              {select.itemIndicator({
                id: item.value,
                item: item.value,
              }).present && (
                <span
                  mix={select.mix.itemIndicator({
                    id: item.value,
                    item: item.value,
                  })}
                >
                  <Icon icon={Check} />
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export { Example }
