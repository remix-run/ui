import { createRoot, type Handle } from "remix/component"
import { createAutocomplete } from "@ui-sdk/remix/autocomplete"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { createCommand } from "@ui-sdk/remix/command"
import { createMenu } from "@ui-sdk/remix/menu"
import { createNavigationMenu } from "@ui-sdk/remix/navigation-menu"
import { createSelect } from "@ui-sdk/remix/select"
import { createTabs } from "@ui-sdk/remix/tabs"
import { createToggle, createToggleGroup } from "@ui-sdk/remix/toggle"
import {
  icons,
  iconsFixture as f,
  iconsOptions,
  type IconName,
} from "tests/fixtures/item-icons.ts"

function Svg(handle: Handle<{ name: IconName }>) {
  return () => {
    const { name } = handle.props
    return (
      <svg
        viewBox="0 0 16 16"
        width="16"
        height="16"
        fill="none"
        stroke="currentColor"
      >
        <title>{icons[name].title}</title>
        <path d={icons[name].path} />
      </svg>
    )
  }
}

const glyph = (entry: { icon?: IconName; emoji?: string }) =>
  entry.icon ? <Svg name={entry.icon} /> : entry.emoji

const renderSegments = (
  segments: readonly { text: string; match: boolean }[]
) =>
  segments.map((segment, index) =>
    segment.match ? <mark key={index}>{segment.text}</mark> : segment.text
  )

function IconToggle(
  handle: Handle<{
    value: string
    label?: string
    ariaLabel?: string
    entry: { icon?: IconName; emoji?: string }
    group: ReturnType<typeof createToggleGroup>
  }>
) {
  const toggle = createToggle(handle, {
    value: handle.props.value,
    group: () => handle.props.group.api,
  })
  return () => {
    const { label, ariaLabel, entry } = handle.props
    return (
      <button class="toggle" aria-label={ariaLabel} mix={toggle.root()}>
        <span mix={toggle.icon()}>{glyph(entry)}</span>
        {label}
      </button>
    )
  }
}

function Fixture(handle: Handle) {
  let action = ""
  const setAction = (next: string) => {
    action = next
    handle.update()
  }
  const {
    unnamed,
    select: selectDefault,
    combobox: comboboxDefault,
  } = iconsOptions()

  const menu = createMenu(handle, {
    onAction: (value) => setAction(`menu:${value}`),
  })

  const select = createSelect(handle, {
    placeholder: f.select.placeholder,
    defaultValue: selectDefault,
    onValueChange: (value) => setAction(`select:${value}`),
  })

  const combobox = createCombobox(handle, {
    defaultValue: comboboxDefault,
    onValueChange: (value) => setAction(`combobox:${value}`),
  })

  const autocomplete = createAutocomplete(handle)

  const command = createCommand(handle, {
    onAction: (value) => setAction(`command:${value}`),
  })

  const tabs = createTabs(handle)
  const toggles = createToggleGroup(handle)
  const nav = createNavigationMenu(handle)

  return () => {
    const menuContent = menu.content()
    const iconOnly = menu.item(f.menu.iconOnly.value)
    const unnamedItem = menu.item(f.unnamed.value)
    const selectValueIcon = select.valueIcon()
    const selectValue = select.value()
    const selectContent = select.content()
    const comboboxValueIcon = combobox.valueIcon()
    const comboboxContent = combobox.content()
    const autocompleteContent = autocomplete.content()
    const autocompleteEmpty = autocomplete.empty()
    const commandEmpty = command.empty()
    return (
      <div class="fixture icons-fixture">
        <button>Before</button>

        <button class="trigger" mix={menu.trigger()}>
          {f.menu.trigger}
        </button>
        {menuContent.present ? (
          <div class="popup" mix={menuContent}>
            {f.menu.items.map((item) => {
              const option = menu.item(item.value)
              return (
                <div key={item.value} mix={option}>
                  {item.icon || item.emoji ? (
                    <span mix={option.icon({ mirror: item.mirror })}>
                      {glyph(item)}
                    </span>
                  ) : null}
                  {item.label}
                </div>
              )
            })}
            <div aria-label={f.menu.iconOnly.label} mix={iconOnly}>
              <span mix={iconOnly.icon()}>{glyph(f.menu.iconOnly)}</span>
            </div>
            {unnamed ? (
              <div mix={unnamedItem}>
                <span mix={unnamedItem.icon()}>
                  <Svg name={f.unnamed.icon} />
                </span>
              </div>
            ) : null}
          </div>
        ) : null}

        <label class="label" mix={select.label()}>
          {f.select.label}
        </label>
        <button class="trigger" mix={select.trigger()}>
          {selectValueIcon.present ? (
            <span class="value-icon" mix={selectValueIcon} />
          ) : null}
          <span class="value" mix={selectValue}>
            {selectValue.state.label}
          </span>
        </button>
        {selectContent.present ? (
          <div class="popup list-popup" mix={selectContent}>
            {f.select.items.map((item) => {
              const option = select.item(item.value)
              return (
                <div key={item.value} class="item" mix={option}>
                  {item.icon || item.emoji ? (
                    <span mix={option.icon()}>{glyph(item)}</span>
                  ) : null}
                  {item.label}
                </div>
              )
            })}
          </div>
        ) : null}

        <label class="label" mix={combobox.label()}>
          {f.combobox.label}
        </label>
        {comboboxValueIcon.present ? (
          <span class="value-icon" mix={comboboxValueIcon} />
        ) : null}
        <input class="input" mix={combobox.input()} />
        {comboboxContent.present ? (
          <div class="popup list-popup" mix={comboboxContent}>
            <div mix={combobox.list()}>
              {f.combobox.items.map((item) => {
                const option = combobox.item(item.value, { label: item.label })
                const text = option.text({ text: item.label })
                return (
                  <div key={item.value} class="item" mix={option}>
                    {item.icon || item.emoji ? (
                      <span mix={option.icon()}>{glyph(item)}</span>
                    ) : null}
                    <span mix={text}>
                      {renderSegments(text.state.segments)}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        ) : null}

        <label class="label" mix={autocomplete.label()}>
          {f.autocomplete.label}
        </label>
        <input class="input" mix={autocomplete.input()} />
        {autocompleteContent.present ? (
          <div class="popup list-popup" mix={autocompleteContent}>
            {autocompleteEmpty.present ? (
              <div class="empty" mix={autocompleteEmpty}>
                No results
              </div>
            ) : null}
            <div mix={autocomplete.list()}>
              {f.autocomplete.items.map((item) => {
                const option = autocomplete.item(item.label, {
                  label: item.label,
                })
                const text = option.text({ text: item.label })
                return (
                  <div key={item.value} class="item" mix={option}>
                    <span mix={option.icon()}>{glyph(item)}</span>
                    <span mix={text}>
                      {renderSegments(text.state.segments)}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        ) : null}

        <div class="command" mix={command.root()}>
          <input
            class="input"
            aria-label={f.command.label}
            mix={command.input()}
          />
          {commandEmpty.present ? (
            <div class="empty" mix={commandEmpty}>
              No results
            </div>
          ) : null}
          <div class="command-list" mix={command.list()}>
            {f.command.items.map((item) => {
              const option = command.item(item.value, { label: item.label })
              const text = option.text({ text: item.label })
              return (
                <div key={item.value} class="item" mix={option}>
                  {item.icon || item.emoji ? (
                    <span mix={option.icon()}>{glyph(item)}</span>
                  ) : null}
                  <span mix={text}>{renderSegments(text.state.segments)}</span>
                </div>
              )
            })}
          </div>
        </div>

        <div class="tabs" mix={tabs.root()}>
          <div class="tablist" aria-label={f.tabs.label} mix={tabs.list()}>
            {f.tabs.tabs.map((tab) => (
              <button key={tab.value} class="tab" mix={tabs.tab(tab.value)}>
                <span mix={tabs.tabIcon({ item: tab.value })}>
                  {glyph(tab)}
                </span>
                {tab.label}
              </button>
            ))}
            <button
              class="tab"
              aria-label={f.tabs.iconOnly.label}
              mix={tabs.tab(f.tabs.iconOnly.value)}
            >
              <span mix={tabs.tabIcon({ item: f.tabs.iconOnly.value })}>
                {glyph(f.tabs.iconOnly)}
              </span>
            </button>
          </div>
        </div>

        <div
          aria-label={f.toggles.label}
          class="toggle-group"
          mix={toggles.group()}
        >
          <IconToggle
            value={f.toggles.bold.value}
            label={f.toggles.bold.label}
            entry={f.toggles.bold}
            group={toggles}
          />
          <IconToggle
            value={f.toggles.iconOnly.value}
            ariaLabel={f.toggles.iconOnly.label}
            entry={f.toggles.iconOnly}
            group={toggles}
          />
        </div>

        <nav aria-label={f.navigation.label} class="nav-menu" mix={nav.root()}>
          <ul class="nav-list" mix={nav.list()}>
            {f.navigation.links.map((link) => (
              <li key={link.value} mix={nav.item(link.value)}>
                <a href={`#${link.value}`} class="nav-link" mix={nav.link()}>
                  <span
                    mix={nav.linkIcon({
                      item: link.value,
                      mirror: link.mirror,
                    })}
                  >
                    {glyph(link)}
                  </span>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button>After</button>
        <output role="status" aria-label="Last action">
          {action}
        </output>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
