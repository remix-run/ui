import { Check, ChevronDown } from "lucide"
import { createSelect } from "@ui-sdk/remix/select"
import { Icon } from "../../../shared/remix/icon"
import { createHoverCard } from "@ui-sdk/remix/hover-card"
import { type Handle } from "remix/component"

const sides: { value: Side; label: string }[] = [
  { value: "top", label: "Top" },
  { value: "right", label: "Right" },
  { value: "bottom", label: "Bottom" },
  { value: "left", label: "Left" },
]
const aligns: { value: Align; label: string }[] = [
  { value: "start", label: "Start" },
  { value: "center", label: "Center" },
  { value: "end", label: "End" },
]
type Side = "top" | "right" | "bottom" | "left"
type Align = "start" | "center" | "end"
function Example(handle: Handle) {
  let side: Side = "bottom"
  let align: Align = "center"

  const sidePicker = createSelect(handle, {
    items: sides,
    value: side,
    onValueChange: (next) => {
      if (next !== null) {
        side = next
        handle.update()
      }
    },
  })

  const alignPicker = createSelect(handle, {
    items: aligns,
    value: align,
    onValueChange: (next) => {
      if (next !== null) {
        align = next
        handle.update()
      }
    },
  })
  const hoverCard = createHoverCard(handle)
  return () => {
    sidePicker.setOptions({ value: side })
    alignPicker.setOptions({ value: align })
    const sideValue = sidePicker.value()
    const alignValue = alignPicker.value()
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <div mix={sidePicker.label()}>Side</div>
          <button mix={sidePicker.trigger()}>
            <span mix={sideValue}>
              {sideValue.state.placeholder
                ? sidePicker.state.placeholder
                : sideValue.state.label}
            </span>
            <Icon icon={ChevronDown} />
          </button>
          <div mix={sidePicker.content()}>
            {sides.map((option) => {
              const item = sidePicker.item({ value: option.value })
              return (
                <div key={option.value} mix={item}>
                  {option.label}
                  <span mix={item.indicator()}>
                    <Icon icon={Check} />
                  </span>
                </div>
              )
            })}
          </div>

          <div mix={alignPicker.label()}>Align</div>
          <button mix={alignPicker.trigger()}>
            <span mix={alignValue}>
              {alignValue.state.placeholder
                ? alignPicker.state.placeholder
                : alignValue.state.label}
            </span>
            <Icon icon={ChevronDown} />
          </button>
          <div mix={alignPicker.content()}>
            {aligns.map((option) => {
              const item = alignPicker.item({ value: option.value })
              return (
                <div key={option.value} mix={item}>
                  {option.label}
                  <span mix={item.indicator()}>
                    <Icon icon={Check} />
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        <a href="https://example.com/people/ines" mix={hoverCard.trigger()}>
          @ines
        </a>
        <div mix={hoverCard.content({ side, align, sideOffset: 10 })}>
          <div mix={hoverCard.arrow()} />
          <p>Inès Moreau</p>
          <p>Product designer. Leads the checkout redesign.</p>
        </div>
      </div>
    )
  }
}

export { Example }
