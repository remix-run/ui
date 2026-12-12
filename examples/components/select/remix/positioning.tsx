import { ref, type Handle } from "@remix-run/component"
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
  let box: HTMLDivElement | undefined
  const boxRef = ref((element: HTMLDivElement) => {
    box = element
  })
  const sidePicker = createSelect(handle, {
    items: sides,
    defaultValue: side,
    onValueChange(next) {
      side = next as Side
      handle.update()
    },
    onChange: () => handle.update(),
  })
  const alignPicker = createSelect(handle, {
    items: aligns,
    defaultValue: align,
    onValueChange(next) {
      align = next as Align
      handle.update()
    },
    onChange: () => handle.update(),
  })
  const checkbox = createCheckbox(handle, {
    onChange: () => handle.update(),
  })
  const select = createSelect(handle, {
    items: fonts,
    defaultValue: "inter",
    onChange: () => handle.update(),
  })

  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        {(
          [
            [sidePicker, "Side", sides],
            [alignPicker, "Align", aligns],
          ] as const
        ).map(([picker, label, options]) => (
          <div key={label}>
            <div mix={picker.mix.label()}>{label}</div>
            <button mix={picker.mix.trigger()}>
              <span mix={picker.mix.value()}>{picker.value.label}</span>
              <Icon icon={ChevronDown} />
            </button>
            {picker.content.present && (
              <div mix={picker.mix.content()}>
                {options.map((item) => (
                  <div key={item.value} mix={picker.mix.item(item)}>
                    {item.label}
                    {picker.itemIndicator({ id: item.value, item: item.value })
                      .present && (
                      <span
                        mix={picker.mix.itemIndicator({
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
        ))}
        <label data-slot="label">
          <button mix={checkbox.mix.root()}>
            {checkbox.indicator.present && (
              <span mix={checkbox.mix.indicator()}>
                <Icon icon={Check} />
              </span>
            )}
          </button>
          Anchor to the box
        </label>
      </div>
      <div data-slot="card" mix={boxRef}>
        <button aria-label="Font" mix={select.mix.trigger()}>
          <span mix={select.mix.value()}>{select.value.label}</span>
          <Icon icon={ChevronDown} />
        </button>
        {select.content({
          side,
          align,
          sideOffset: 10,
          alignOffset: 0,
          collisionPadding: 16,
          anchor: checkbox.state.checked ? box : undefined,
        }).present && (
          <div
            mix={select.mix.content({
              side,
              align,
              sideOffset: 10,
              alignOffset: 0,
              collisionPadding: 16,
              anchor: checkbox.state.checked ? box : undefined,
            })}
          >
            <div mix={select.mix.arrow()} />
            {fonts.map((item) => (
              <div
                key={item.value}
                mix={select.mix.item({
                  value: item.value,
                  label: item.label,
                })}
              >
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
    </div>
  )
}

export { Example }
