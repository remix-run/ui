import { Portal, ref, type Handle } from "remix/component"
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
  })

  let container: HTMLDivElement | undefined
  const destination = ref((element: HTMLDivElement) => {
    container = element
  })

  return () => {
    const value = select.value()
    const content = select.content()
    return (
      <div data-slot="stack">
        <div mix={field}>
          <field.Context>
            <label mix={field.label()}>Font</label>
            <button mix={select.trigger()}>
              <span mix={value}>{value.state.label}</span>
              <Icon icon={ChevronDown} />
            </button>
            {content.present && container && (
              <Portal container={container}>
                <div mix={content}>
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
              </Portal>
            )}
          </field.Context>
        </div>
        <div data-slot="card" mix={destination} />
      </div>
    )
  }
}

export { Example }
