import type { Handle } from "@remix-run/component"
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

function Example(handle: Handle) {
  const bar = createMenubar(handle)
  const menuOptions = {
    menubar: () => bar.api,
    onChange: () => handle.update(),
  }
  const profile = createMenu(handle, menuOptions)
  const theme = createMenu(handle, menuOptions)
  let selected = "system"

  function radios(
    menu: ReturnType<typeof createMenu>,
    choices: { value: string; label: string }[],
    group: MenuRadioGroupProps
  ) {
    const name = group.name ?? "choice"
    return (
      <div mix={menu.mix.radioGroup({ ...group, name })}>
        {choices.map(({ value, label }) => {
          const indicator = {
            item: "radio-item" as const,
            itemKey: value,
            group: name,
          }
          return (
            <div key={value} mix={menu.mix.radioItem(value, { group: name })}>
              {menu.itemIndicator(indicator).present && (
                <span mix={menu.mix.itemIndicator(indicator)} />
              )}
              {label}
            </div>
          )
        })}
      </div>
    )
  }

  return () => (
    <div data-slot="stack">
      <div mix={bar.mix.root()}>
        <button mix={profile.mix.trigger()}>Profiles</button>
        {profile.content.present && (
          <div mix={profile.mix.content()}>
            {radios(profile, profiles, {
              name: "profile",
              defaultValue: "ines",
            })}
          </div>
        )}
        <button mix={theme.mix.trigger()}>Theme</button>
        {theme.content.present && (
          <div mix={theme.mix.content()}>
            {radios(theme, themes, {
              name: "theme",
              value: selected,
              onValueChange(next) {
                selected = next
                handle.update()
              },
            })}
          </div>
        )}
      </div>
      <output data-slot="output">Theme: {selected}</output>
    </div>
  )
}

export { Example }
