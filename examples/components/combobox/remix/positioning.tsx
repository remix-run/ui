import { type Handle } from "remix/component"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const frameworks = [
  { value: "next", label: "Next.js" },
  { value: "sveltekit", label: "SvelteKit" },
  { value: "nuxt", label: "Nuxt" },
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
  { value: "solidstart", label: "SolidStart" },
  { value: "qwik", label: "Qwik City" },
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

function PlacementSelect(
  handle: Handle<{
    label: string
    items: typeof sides
    defaultValue: string
    onValueChange: (value: string) => void
  }>
) {
  const select = createSelect(handle, {
    items: handle.props.items,
    defaultValue: handle.props.defaultValue,
    onValueChange(value) {
      if (value) {
        handle.props.onValueChange(value)
      }
    },
  })

  return () => {
    select.setOptions({ items: handle.props.items })
    const selectValue = select.value()
    return (
      <>
        <div mix={select.label()}>{handle.props.label}</div>
        <button mix={select.trigger()}>
          <span mix={selectValue}>{selectValue.state.label}</span>
          <Icon icon={ChevronDown} />
        </button>
        <div mix={select.content()}>
          {handle.props.items.map(({ value, label }) => {
            const option = select.item({ value })
            return (
              <div key={value} mix={option}>
                {label}
                <span mix={option.indicator()}>
                  <Icon icon={Check} />
                </span>
              </div>
            )
          })}
        </div>
      </>
    )
  }
}

function Example(handle: Handle) {
  let side: Side = "bottom"
  let align: Align = "start"
  const checkbox = createCheckbox(handle)
  const combobox = createCombobox(handle)

  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <PlacementSelect
          label="Side"
          items={sides}
          defaultValue={side}
          onValueChange={(value) => {
            side = value as Side
            handle.update()
          }}
        />
        <PlacementSelect
          label="Align"
          items={aligns}
          defaultValue={align}
          onValueChange={(value) => {
            align = value as Align
            handle.update()
          }}
        />
        <label data-slot="label">
          <button mix={checkbox}>
            <span mix={checkbox.indicator()}>
              <Icon icon={Check} />
            </span>
          </button>
          Anchor to the box
        </label>
      </div>
      <div data-slot="card" mix={checkbox.state.checked && combobox.anchor()}>
        <input
          aria-label="Framework"
          placeholder="Framework"
          mix={combobox.input()}
        />
        <div
          mix={combobox.content({
            side,
            align,
            sideOffset: 10,
            alignOffset: 0,
            collisionPadding: 16,
          })}
        >
          <div mix={combobox.empty()}>No frameworks found.</div>
          <div mix={combobox.list()}>
            {frameworks.map(({ value, label }) => {
              const option = combobox.item({ value, label })
              return (
                <div key={value} mix={option}>
                  {label}
                  <span mix={option.indicator()}>
                    <Icon icon={Check} />
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export { Example }
