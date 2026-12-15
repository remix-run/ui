import { type Handle } from "remix/component"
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
  })

  return () => {
    const value = select.value()
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Text alignment</label>
          <button mix={select.trigger()}>
            <span mix={select.valueIcon()} />
            <span mix={value}>{value.state.label}</span>
            <Icon icon={ChevronDown} />
          </button>
          <div mix={select.content()}>
            {alignments.map((item) => {
              const option = select.item({
                value: item.value,
                label: item.label,
              })
              return (
                <div key={item.value} mix={option}>
                  <span mix={option.icon({ mirror: item.mirror })}>
                    <Icon icon={item.icon} />
                  </span>
                  {item.label}
                  <span mix={option.indicator()}>
                    <Icon icon={Check} />
                  </span>
                </div>
              )
            })}
          </div>
        </field.Context>
      </div>
    )
  }
}

export { Example }
