import type { Handle } from "remix/component"
import { createPopover } from "@ui-sdk/remix/popover"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const sides = [
  { value: "top", label: "Top" },
  { value: "right", label: "Right" },
  { value: "bottom", label: "Bottom" },
  { value: "left", label: "Left" },
]
const aligns = [
  { value: "start", label: "Start" },
  { value: "center", label: "Center" },
  { value: "end", label: "End" },
]
type Side = "top" | "right" | "bottom" | "left"
type Align = "start" | "center" | "end"

function Choice(
  handle: Handle<{
    label: string
    items: { value: string; label: string }[]
    value: string
    onSelect: (value: string) => void
  }>
) {
  const field = createField(handle)
  const select = createSelect(handle, {
    items: handle.props.items,
    defaultValue: handle.props.value,
    onValueChange(next) {
      if (typeof next === "string") {
        handle.props.onSelect(next)
      }
    },
  })
  return () => {
    const { items, label } = handle.props
    select.setOptions({ items })
    const selectValue = select.value()
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>{label}</label>
          <button mix={select.trigger()}>
            <span mix={selectValue}>{selectValue.state.label}</span>
            <Icon icon={ChevronDown} />
          </button>
          <div mix={select.content()}>
            {items.map((item) => {
              const option = select.item(item)
              return (
                <div key={item.value} mix={option}>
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

function Example(handle: Handle) {
  const popover = createPopover(handle)
  let side: Side = "bottom"
  let align: Align = "center"

  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <Choice
          label="Side"
          items={sides}
          value={side}
          onSelect={(next) => {
            side = next as Side
            handle.update()
          }}
        />
        <Choice
          label="Align"
          items={aligns}
          value={align}
          onSelect={(next) => {
            align = next as Align
            handle.update()
          }}
        />
      </div>
      <button mix={popover.trigger()}>Delivery</button>
      <div mix={popover.content({ side, align, sideOffset: 8 })}>
        <h2 mix={popover.title()}>Delivery window</h2>
        <p mix={popover.description()}>
          Arrives Tuesday between 9 AM and noon.
        </p>
      </div>
    </div>
  )
}

export { Example }
