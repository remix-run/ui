import { Portal, ref, type Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const fonts = [
  { value: "inter", label: "Inter" },
  { value: "geist", label: "Geist" },
  { value: "source-serif", label: "Source Serif" },
  { value: "geist-mono", label: "Geist Mono" },
]

function Example(handle: Handle) {
  const field = createField(handle)
  const select = createSelect(handle, {
    items: fonts,
    defaultValue: "inter",
    onChange: () => handle.update(),
  })

  let container: HTMLDivElement | undefined
  const destination = ref((element: HTMLDivElement) => {
    container = element
  })

  return () => (
    <div data-slot="stack">
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Font</label>
        <button mix={[field.mix.control(), select.mix.trigger()]}>
          <span mix={select.mix.value()}>{select.value.label}</span>
          <Icon icon={ChevronDown} />
        </button>
        {select.content.present && container && (
          <Portal container={container}>
            <div mix={select.mix.content()}>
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
          </Portal>
        )}
      </div>
      <div data-slot="card" mix={destination} />
    </div>
  )
}

export { Example }
