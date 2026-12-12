import { Check } from "lucide"
import { useLog } from "../../../shared/remix/log"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

const titles = [
  "Designer",
  "Engineer",
  "Engineering manager",
  "Product manager",
  "Researcher",
]
function Example(handle: Handle) {
  const log = useLog(handle)
  let value: string | null = null
  function setValue(next: typeof value) {
    value = next
    update()
  }
  const comboboxOptions = () =>
    ({
      allowCustomValue: true,
      value,
      onValueChange: (next, details) => {
        setValue(next)
        log(`${next ? `“${next}”` : "No title"} (${details.reason})`)
      },
    }) satisfies NonNullable<Parameters<typeof createCombobox>[1]>
  const combobox = createCombobox(handle, {
    ...comboboxOptions(),
    onChange: () => handle.update(),
  })
  function update() {
    combobox.instance.setOptions({
      ...comboboxOptions(),
      id: combobox.instance.id,
    })
    handle.update()
  }
  return () => (
    <>
      <div data-slot="stack">
        <label mix={combobox.mix.label()}>Job title</label>
        <input placeholder="Type any title…" mix={combobox.mix.input()} />
      </div>
      {combobox.content().present ? (
        <div mix={combobox.mix.content()}>
          <div mix={combobox.mix.empty()}>
            {combobox.empty.empty
              ? `Press Enter to use “${combobox.empty.query}”.`
              : null}
          </div>
          <div mix={combobox.mix.list()}>
            {titles.map((title) => (
              <div key={title} mix={combobox.mix.item({ value: title })}>
                {title}
                {combobox.itemIndicator({
                  item: combobox.api.internal.keyOf(title),
                }).present ? (
                  <span
                    mix={combobox.mix.itemIndicator({
                      item: combobox.api.internal.keyOf(title),
                    })}
                  >
                    <Icon icon={Check} />
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </>
  )
}

export { Example }
