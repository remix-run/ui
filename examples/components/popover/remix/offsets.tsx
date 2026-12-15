import type { Handle } from "remix/component"
import { createPopover } from "@ui-sdk/remix/popover"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const choices = [
  { name: "sideOffset", label: "Side offset", values: ["4", "8", "16", "24"] },
  { name: "alignOffset", label: "Align offset", values: ["-16", "0", "16"] },
  {
    name: "collisionPadding",
    label: "Collision padding",
    values: ["8", "24", "48"],
  },
] as const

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
      if (next !== null) {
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
  const offsets = {
    sideOffset: "8",
    alignOffset: "0",
    collisionPadding: "8",
  }

  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        {choices.map(({ name, label, values }) => (
          <Choice
            key={name}
            label={label}
            items={values.map((value) => ({
              value,
              label: `${value}px`,
            }))}
            value={offsets[name]}
            onSelect={(next) => {
              offsets[name] = next
              handle.update()
            }}
          />
        ))}
      </div>
      <button mix={popover.trigger()}>Delivery</button>
      <div
        mix={popover.content({
          align: "start",
          sideOffset: Number(offsets.sideOffset),
          alignOffset: Number(offsets.alignOffset),
          collisionPadding: Number(offsets.collisionPadding),
        })}
      >
        <h2 mix={popover.title()}>Delivery window</h2>
        <p mix={popover.description()}>
          Arrives Tuesday between 9 AM and noon.
        </p>
      </div>
    </div>
  )
}

export { Example }
