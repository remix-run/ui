import { type Handle } from "@remix-run/component"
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
    onChange: () => handle.update(),
  })

  return () => (
    <>
      <div mix={select.mix.label()}>{handle.props.label}</div>
      <button mix={select.mix.trigger()}>
        <span mix={select.mix.value()}>{select.value.label}</span>
        <Icon icon={ChevronDown} />
      </button>
      {select.content.present && (
        <div mix={select.mix.content()}>
          {handle.props.items.map(({ value, label }) => {
            const part = { item: select.api.internal.keyOf(value) }
            return (
              <div key={value} mix={select.mix.item({ value })}>
                {label}
                {select.itemIndicator(part).present && (
                  <span mix={select.mix.itemIndicator(part)}>
                    <Icon icon={Check} />
                  </span>
                )}
              </div>
            )
          })}
        </div>
      )}
    </>
  )
}

function Example(handle: Handle) {
  let side: Side = "bottom"
  let align: Align = "start"
  const anchor = `${handle.id}-framework`
  const checkbox = createCheckbox(handle, { onChange: () => handle.update() })
  const combobox = createCombobox(handle, { onChange: () => handle.update() })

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
      <div id={anchor} data-slot="card">
        <input
          aria-label="Framework"
          placeholder="Framework"
          mix={combobox.mix.input()}
        />
        {combobox.content.present && (
          <div
            mix={combobox.mix.content({
              side,
              align,
              sideOffset: 10,
              alignOffset: 0,
              collisionPadding: 16,
              anchor: checkbox.state.checked ? `[id="${anchor}"]` : undefined,
            })}
          >
            <div mix={combobox.mix.empty()}>No frameworks found.</div>
            <div mix={combobox.mix.list()}>
              {frameworks.map(({ value, label }) => {
                const part = { item: combobox.api.internal.keyOf(value) }
                return (
                  <div key={value} mix={combobox.mix.item({ value, label })}>
                    {label}
                    {combobox.itemIndicator(part).present && (
                      <span mix={combobox.mix.itemIndicator(part)}>
                        <Icon icon={Check} />
                      </span>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export { Example }
