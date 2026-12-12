import type { Handle } from "@remix-run/component"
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
  const { items, value, onSelect } = handle.props
  const select = createSelect(handle, {
    items,
    defaultValue: value,
    onValueChange(next) {
      if (typeof next === "string") {
        onSelect(next)
      }
    },
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>{handle.props.label}</label>
      <button mix={[field.mix.control(), select.mix.trigger()]}>
        <span mix={select.mix.value()}>{select.value.label}</span>
        <Icon icon={ChevronDown} />
      </button>
      {select.content.present && (
        <div mix={select.mix.content()}>
          {items.map((item) => (
            <div key={item.value} mix={select.mix.item(item)}>
              {item.label}
              {select.itemIndicator({ item: item.value }).present && (
                <span mix={select.mix.itemIndicator({ item: item.value })}>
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

function Example(handle: Handle) {
  const popover = createPopover(handle, { onPresent: () => handle.update() })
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
      <button mix={popover.mix.trigger()}>Delivery</button>
      {popover.content({ side, align, sideOffset: 8 }).present && (
        <div mix={popover.mix.content({ side, align, sideOffset: 8 })}>
          <h2 mix={popover.mix.title()}>Delivery window</h2>
          <p mix={popover.mix.description()}>
            Arrives Tuesday between 9 AM and noon.
          </p>
        </div>
      )}
    </div>
  )
}

export { Example }
