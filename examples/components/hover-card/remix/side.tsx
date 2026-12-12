import { Check, ChevronDown } from "lucide"
import { createSelect } from "@ui-sdk/remix/select"
import { Icon } from "../../../shared/remix/icon"
import { createHoverCard } from "@ui-sdk/remix/hover-card"
import { type Handle } from "@remix-run/component"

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
function Example(handle: Handle) {
  let side: Side = "bottom"
  function setSide(next: typeof side) {
    side = next
    update()
  }
  let align: Align = "center"
  function setAlign(next: typeof align) {
    align = next
    update()
  }
  const selectOptions = () =>
    ({
      items: sides,
      value: side,
      onValueChange: (next) => next && setSide(next as Side),
    }) satisfies NonNullable<Parameters<typeof createSelect>[1]>
  const select = createSelect(handle, {
    ...selectOptions(),
    onChange: () => handle.update(),
  })
  const select1Options = () =>
    ({
      items: aligns,
      value: align,
      onValueChange: (next) => next && setAlign(next as Align),
    }) satisfies NonNullable<Parameters<typeof createSelect>[1]>
  const select1 = createSelect(handle, {
    ...select1Options(),
    onChange: () => handle.update(),
  })
  const hoverCard = createHoverCard(handle, { onChange: () => handle.update() })
  function update() {
    select.instance.setOptions({ ...selectOptions(), id: select.instance.id })
    select1.instance.setOptions({
      ...select1Options(),
      id: select1.instance.id,
    })
    handle.update()
  }
  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <div mix={select.mix.label()}>Side</div>
        <button mix={select.mix.trigger()}>
          <span mix={select.mix.value()}>
            {select.value.placeholder
              ? select.state.placeholder
              : select.value.label}
          </span>
          <Icon icon={ChevronDown} />
        </button>
        {select.content().present ? (
          <div mix={select.mix.content()}>
            {sides.map((option) => (
              <div
                key={option.value}
                mix={select.mix.item({ value: option.value })}
              >
                {option.label}
                {select.itemIndicator({
                  item: select.api.internal.keyOf(option.value),
                }).present ? (
                  <span
                    mix={select.mix.itemIndicator({
                      item: select.api.internal.keyOf(option.value),
                    })}
                  >
                    <Icon icon={Check} />
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        ) : null}

        <div mix={select1.mix.label()}>Align</div>
        <button mix={select1.mix.trigger()}>
          <span mix={select1.mix.value()}>
            {select1.value.placeholder
              ? select1.state.placeholder
              : select1.value.label}
          </span>
          <Icon icon={ChevronDown} />
        </button>
        {select1.content().present ? (
          <div mix={select1.mix.content()}>
            {aligns.map((option) => (
              <div
                key={option.value}
                mix={select1.mix.item({ value: option.value })}
              >
                {option.label}
                {select1.itemIndicator({
                  item: select1.api.internal.keyOf(option.value),
                }).present ? (
                  <span
                    mix={select1.mix.itemIndicator({
                      item: select1.api.internal.keyOf(option.value),
                    })}
                  >
                    <Icon icon={Check} />
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        ) : null}
      </div>

      <a href="https://example.com/people/ines" mix={hoverCard.mix.trigger()}>
        @ines
      </a>
      {hoverCard.content({ side, align, sideOffset: 10 }).present ? (
        <div
          mix={hoverCard.mix.content({
            side,
            align,
            sideOffset: 10,
          })}
        >
          <div mix={hoverCard.mix.arrow()} />
          <p>Inès Moreau</p>
          <p>Product designer. Leads the checkout redesign.</p>
        </div>
      ) : null}
    </div>
  )
}

export { Example }
