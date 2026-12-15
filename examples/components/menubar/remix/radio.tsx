import type { Handle } from "remix/component"
import { createMenu, type MenuRadioGroupProps } from "@ui-sdk/remix/menu"
import { createMenubar } from "@ui-sdk/remix/menubar"

const profiles = [
  { value: "hollis", label: "Hollis" },
  { value: "ines", label: "Inès" },
  { value: "kofi", label: "Kofi" },
]

const themes = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
]

function RadioMenu(
  handle: Handle<{
    label: string
    choices: { value: string; label: string }[]
    group: MenuRadioGroupProps
  }>
) {
  const menu = createMenu(handle)
  return () => {
    const { label, choices, group } = handle.props
    const radios = menu.radioGroup({
      ...group,
      name: group.name ?? "choice",
    })
    return (
      <>
        <button mix={menu.trigger()}>{label}</button>
        <div mix={menu.content()}>
          <div mix={radios}>
            {choices.map(({ value, label }) => {
              const choice = radios.radioItem({ value })
              return (
                <div key={value} mix={choice}>
                  <span mix={choice.indicator()} />
                  {label}
                </div>
              )
            })}
          </div>
        </div>
      </>
    )
  }
}

function Example(handle: Handle) {
  const bar = createMenubar(handle)
  let selected = "system"

  return () => (
    <div data-slot="stack">
      <div mix={bar}>
        <bar.Context>
          <RadioMenu
            label="Profiles"
            choices={profiles}
            group={{ name: "profile", defaultValue: "ines" }}
          />
          <RadioMenu
            label="Theme"
            choices={themes}
            group={{
              name: "theme",
              value: selected,
              onValueChange(next) {
                selected = next
                handle.update()
              },
            }}
          />
        </bar.Context>
      </div>
      <output data-slot="output">Theme: {selected}</output>
    </div>
  )
}

export { Example }
