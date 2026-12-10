import { createRoot, type Handle } from "@remix-run/component"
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
      <button class="toggle" aria-label={ariaLabel} mix={toggle.mix.root()}>
        <span mix={toggle.mix.icon()}>{glyph(entry)}</span>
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
    onPresent: () => handle.update(),
    onAction: (value) => setAction(`menu:${value}`),
  })

  const select = createSelect<string>(handle, {
    placeholder: f.select.placeholder,
    defaultValue: selectDefault,
    onChange: () => handle.update(),
    onValueChange: (value) => setAction(`select:${value}`),
  })

  const combobox = createCombobox<string>(handle, {
    defaultValue: comboboxDefault,
    onChange: () => handle.update(),
    onValueChange: (value) => setAction(`combobox:${value}`),
  })

  const autocomplete = createAutocomplete(handle, {
    onChange: () => handle.update(),
  })

  const command = createCommand(handle, {
    onChange: () => handle.update(),
    onAction: (value) => setAction(`command:${value}`),
  })

  const tabs = createTabs(handle)
  const toggles = createToggleGroup(handle)
  const nav = createNavigationMenu(handle)

  return () => (
    <div class="fixture icons-fixture">
      <button>Before</button>

      <button class="trigger" mix={menu.mix.trigger()}>
        {f.menu.trigger}
      </button>
      {menu.open ? (
        <div class="popup" mix={menu.mix.content()}>
          {f.menu.items.map((item) => (
            <div key={item.value} mix={menu.mix.item(item.value)}>
              {item.icon || item.emoji ? (
                <span
                  mix={menu.mix.itemIcon({
                    value: item.value,
                    mirror: item.mirror,
                  })}
                >
                  {glyph(item)}
                </span>
              ) : null}
              {item.label}
            </div>
          ))}
          <div
            aria-label={f.menu.iconOnly.label}
            mix={menu.mix.item(f.menu.iconOnly.value)}
          >
            <span mix={menu.mix.itemIcon({ value: f.menu.iconOnly.value })}>
              {glyph(f.menu.iconOnly)}
            </span>
          </div>
          {unnamed ? (
            <div mix={menu.mix.item(f.unnamed.value)}>
              <span mix={menu.mix.itemIcon({ value: f.unnamed.value })}>
                <Svg name={f.unnamed.icon} />
              </span>
            </div>
          ) : null}
        </div>
      ) : null}

      <label class="label" mix={select.mix.label()}>
        {f.select.label}
      </label>
      <button class="trigger" mix={select.mix.trigger()}>
        {select.valueIcon.present ? (
          <span class="value-icon" mix={select.mix.valueIcon()} />
        ) : null}
        <span class="value" mix={select.mix.value()}>
          {select.value.label}
        </span>
      </button>
      {select.content.present ? (
        <div class="popup list-popup" mix={select.mix.content()}>
          {f.select.items.map((item) => (
            <div
              key={item.value}
              class="item"
              mix={select.mix.item(item.value)}
            >
              {item.icon || item.emoji ? (
                <span
                  mix={select.mix.itemIcon({
                    id: item.value,
                    item: item.value,
                  })}
                >
                  {glyph(item)}
                </span>
              ) : null}
              {item.label}
            </div>
          ))}
        </div>
      ) : null}

      <label class="label" mix={combobox.mix.label()}>
        {f.combobox.label}
      </label>
      {combobox.valueIcon.present ? (
        <span class="value-icon" mix={combobox.mix.valueIcon()} />
      ) : null}
      <input class="input" mix={combobox.mix.input()} />
      {combobox.content.present ? (
        <div class="popup list-popup" mix={combobox.mix.content()}>
          <div mix={combobox.mix.list()}>
            {f.combobox.items.map((item) => {
              const textProps = { id: item.value, text: item.label }
              return (
                <div
                  key={item.value}
                  class="item"
                  mix={combobox.mix.item(item.value, { label: item.label })}
                >
                  {item.icon || item.emoji ? (
                    <span
                      mix={combobox.mix.itemIcon({
                        id: item.value,
                        item: item.value,
                      })}
                    >
                      {glyph(item)}
                    </span>
                  ) : null}
                  <span mix={combobox.mix.itemText(textProps)}>
                    {renderSegments(combobox.itemText(textProps).segments)}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      ) : null}

      <label class="label" mix={autocomplete.mix.label()}>
        {f.autocomplete.label}
      </label>
      <input class="input" mix={autocomplete.mix.input()} />
      {autocomplete.content.present ? (
        <div class="popup list-popup" mix={autocomplete.mix.content()}>
          {autocomplete.empty.present ? (
            <div class="empty" mix={autocomplete.mix.empty()}>
              No results
            </div>
          ) : null}
          <div mix={autocomplete.mix.list()}>
            {f.autocomplete.items.map((item) => {
              const textProps = { id: item.label, text: item.label }
              return (
                <div
                  key={item.value}
                  class="item"
                  mix={autocomplete.mix.item(item.label, { label: item.label })}
                >
                  <span mix={autocomplete.mix.itemIcon({ id: item.label })}>
                    {glyph(item)}
                  </span>
                  <span mix={autocomplete.mix.itemText(textProps)}>
                    {renderSegments(autocomplete.itemText(textProps).segments)}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      ) : null}

      <div class="command" mix={command.mix.root()}>
        <input
          class="input"
          aria-label={f.command.label}
          mix={command.mix.input()}
        />
        {command.empty.present ? (
          <div class="empty" mix={command.mix.empty()}>
            No results
          </div>
        ) : null}
        <div class="command-list" mix={command.mix.list()}>
          {f.command.items.map((item) => {
            const textProps = { id: item.value, text: item.label }
            return (
              <div
                key={item.value}
                class="item"
                mix={command.mix.item(item.value, { label: item.label })}
              >
                {item.icon || item.emoji ? (
                  <span mix={command.mix.itemIcon({ id: item.value })}>
                    {glyph(item)}
                  </span>
                ) : null}
                <span mix={command.mix.itemText(textProps)}>
                  {renderSegments(command.itemText(textProps).segments)}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      <div class="tabs" mix={tabs.mix.root()}>
        <div class="tablist" aria-label={f.tabs.label} mix={tabs.mix.list()}>
          {f.tabs.tabs.map((tab) => (
            <button key={tab.value} class="tab" mix={tabs.mix.tab(tab.value)}>
              <span mix={tabs.mix.tabIcon({ value: tab.value })}>
                {glyph(tab)}
              </span>
              {tab.label}
            </button>
          ))}
          <button
            class="tab"
            aria-label={f.tabs.iconOnly.label}
            mix={tabs.mix.tab(f.tabs.iconOnly.value)}
          >
            <span mix={tabs.mix.tabIcon({ value: f.tabs.iconOnly.value })}>
              {glyph(f.tabs.iconOnly)}
            </span>
          </button>
        </div>
      </div>

      <div
        aria-label={f.toggles.label}
        class="toggle-group"
        mix={toggles.mix.group()}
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

      <nav
        aria-label={f.navigation.label}
        class="nav-menu"
        mix={nav.mix.root()}
      >
        <ul class="nav-list" mix={nav.mix.list()}>
          {f.navigation.links.map((link) => (
            <li key={link.value} mix={nav.mix.item(link.value)}>
              <a
                href={`#${link.value}`}
                class="nav-link"
                mix={nav.mix.link({ value: link.value })}
              >
                <span
                  mix={nav.mix.linkIcon({
                    value: link.value,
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

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
