import type { Handle } from "@remix-run/component"
import { createPopover } from "@ui-sdk/remix/popover"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const choices = {
  sideOffset: { label: "Side offset", values: ["4", "8", "16", "24"] },
  alignOffset: { label: "Align offset", values: ["-16", "0", "16"] },
  collisionPadding: { label: "Collision padding", values: ["8", "24", "48"] },
}
type Name = keyof typeof choices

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
  const offsets: Record<Name, string> = {
    sideOffset: "8",
    alignOffset: "0",
    collisionPadding: "8",
  }

  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        {(Object.keys(choices) as Name[]).map((name) => (
          <Choice
            key={name}
            label={choices[name].label}
            items={choices[name].values.map((value) => ({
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
      <button mix={popover.mix.trigger()}>Delivery</button>
      {popover.content({
        align: "start",
        sideOffset: Number(offsets.sideOffset),
        alignOffset: Number(offsets.alignOffset),
        collisionPadding: Number(offsets.collisionPadding),
      }).present && (
        <div
          mix={popover.mix.content({
            align: "start",
            sideOffset: Number(offsets.sideOffset),
            alignOffset: Number(offsets.alignOffset),
            collisionPadding: Number(offsets.collisionPadding),
          })}
        >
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
