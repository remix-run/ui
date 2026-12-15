import type { Handle } from "remix/component"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const fonts = [
  { value: "inter", label: "Inter" },
  { value: "geist", label: "Geist" },
  { value: "source-serif", label: "Source Serif" },
  { value: "geist-mono", label: "Geist Mono" },
]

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
  let align: Align = "start"
  const sidePicker = createSelect(handle, {
    items: sides,
    defaultValue: side,
    onValueChange(next) {
      side = next as Side
      handle.update()
    },
  })
  const alignPicker = createSelect(handle, {
    items: aligns,
    defaultValue: align,
    onValueChange(next) {
      align = next as Align
      handle.update()
    },
  })
  const checkbox = createCheckbox(handle)
  const select = createSelect(handle, {
    items: fonts,
    defaultValue: "inter",
  })

  return () => {
    const selectValue = select.value()
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          {(
            [
              [sidePicker, "Side", sides],
              [alignPicker, "Align", aligns],
            ] as const
          ).map(([picker, label, options]) => {
            const pickerValue = picker.value()
            return (
              <div key={label}>
                <div mix={picker.label()}>{label}</div>
                <button mix={picker.trigger()}>
                  <span mix={pickerValue}>{pickerValue.state.label}</span>
                  <Icon icon={ChevronDown} />
                </button>
                <div mix={picker.content()}>
                  {options.map((item) => {
                    const option = picker.item(item)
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
              </div>
            )
          })}
          <label data-slot="label">
            <button mix={checkbox}>
              <span mix={checkbox.indicator()}>
                <Icon icon={Check} />
              </span>
            </button>
            Anchor to the box
          </label>
        </div>
        <div data-slot="card" mix={checkbox.state.checked && select.anchor()}>
          <button aria-label="Font" mix={select.trigger()}>
            <span mix={selectValue}>{selectValue.state.label}</span>
            <Icon icon={ChevronDown} />
          </button>
          <div
            mix={select.content({
              side,
              align,
              sideOffset: 10,
              alignOffset: 0,
              collisionPadding: 16,
            })}
          >
            <div mix={select.arrow()} />
            {fonts.map((item) => {
              const option = select.item({
                value: item.value,
                label: item.label,
              })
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
        </div>
      </div>
    )
  }
}

export { Example }
