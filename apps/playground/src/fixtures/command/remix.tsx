import { createRoot, type Handle } from "@remix-run/component"
import {
  createCommand,
  type CommandData,
  type CommandDataItem,
} from "@ui-sdk/remix/command"
import {
  commandData,
  commandFixture as f,
  commandOptions,
  runAction,
} from "tests/fixtures/command.ts"
import { longItems } from "tests/fixtures/select.ts"

function Fixture(handle: Handle<{ data?: boolean }>) {
  const { slow, fail, long, highlight, unvalued, ...options } = commandOptions()
  const data = Boolean(handle.props?.data)
  let action = ""
  let lastHighlight = ""
  const items = long ? longItems() : data ? commandData() : undefined

  const cmd = createCommand(handle, {
    ...options,
    items,
    onAction: (value) => {
      action = `action:${value}`
      handle.update()
      return runAction(slow, fail)
    },
    onValueChange: (value, details) => {
      lastHighlight = `${value}:${details.reason}`
      handle.update()
    },
    onChange: () => handle.update(),
  })

  function renderDataCommands(entries: CommandData, group?: string) {
    return entries.map((entry, index) => {
      if (typeof entry !== "string" && "type" in entry) {
        if (entry.type === "separator") {
          return (
            <div
              key={`separator-${index}`}
              class="separator"
              mix={cmd.mix.separator()}
            />
          )
        }
        const groupId = `group-${entry.label ?? index}`
        return (
          <div key={groupId} mix={cmd.mix.group({ id: groupId })}>
            {entry.label ? (
              <div
                class="label"
                mix={cmd.mix.groupLabel({ id: groupId, group: groupId })}
              >
                {entry.label}
              </div>
            ) : null}
            {renderDataCommands(entry.items, groupId)}
          </div>
        )
      }
      const item: CommandDataItem =
        typeof entry === "string" ? { value: entry, label: entry } : entry
      const textProps = { id: item.value, text: item.label ?? item.value }
      return (
        <div
          key={item.value}
          class="item"
          mix={cmd.mix.item({
            id: item.value,
            value: item.value,
            label: item.label,
            keywords: item.keywords,
            disabled: item.disabled,
            shortcut: item.shortcut,
            group,
            data: true,
          })}
        >
          {highlight ? (
            <span mix={cmd.mix.itemText(textProps)}>
              {cmd
                .itemText(textProps)
                .segments.map((seg, i) =>
                  seg.match ? <mark key={i}>{seg.text}</mark> : seg.text
                )}
            </span>
          ) : (
            item.label
          )}
          {item.shortcut ? (
            <span
              class="shortcut"
              mix={cmd.mix.shortcut({ shortcut: item.shortcut })}
            >
              {cmd.shortcut({ shortcut: item.shortcut }).text}
            </span>
          ) : null}
        </div>
      )
    })
  }

  return () => {
    const firstPageOpen = cmd.page({ value: undefined }).present
    const themePageOpen = cmd.page({ value: "theme" }).present
    return (
      <div class="fixture">
        <button>Before</button>
        <div class="command" mix={cmd.mix.root()}>
          <input class="input" aria-label={f.input} mix={cmd.mix.input()} />
          <div class="empty" mix={cmd.mix.empty()}>
            {cmd.empty.empty ? f.empty : null}
          </div>
          <div class="status" mix={cmd.mix.status()}>
            {cmd.status.loading ? "Loading…" : ""}
          </div>
          <div class="command-list" mix={cmd.mix.list()}>
            {items ? (
              renderDataCommands(cmd.list.items as CommandData)
            ) : (
              <>
                {firstPageOpen
                  ? f.groups.map((group, groupIndex) => {
                      const groupId = `group-${group.label}`
                      return (
                        <>
                          {groupIndex > 0 ? (
                            <div class="separator" mix={cmd.mix.separator()} />
                          ) : null}
                          <div
                            key={group.label}
                            mix={cmd.mix.group({ id: groupId })}
                          >
                            <div
                              class="label"
                              mix={cmd.mix.groupLabel({
                                id: groupId,
                                group: groupId,
                              })}
                            >
                              {group.label}
                            </div>
                            {group.items.map((item, itemIndex) => {
                              const key = unvalued
                                ? `unvalued-${groupIndex}-${itemIndex}`
                                : item.value
                              const shortcut =
                                "shortcut" in item ? item.shortcut : undefined
                              const textProps = { id: key, text: item.label }
                              return (
                                <div
                                  key={item.value}
                                  class="item"
                                  mix={cmd.mix.item({
                                    id: key,
                                    value: key,
                                    keywords:
                                      "keywords" in item
                                        ? item.keywords
                                        : undefined,
                                    disabled:
                                      "disabled" in item
                                        ? item.disabled
                                        : undefined,
                                    shortcut,
                                    page:
                                      "page" in item ? item.page : undefined,
                                    group: groupId,
                                    inPage: null,
                                  })}
                                >
                                  {highlight ? (
                                    <span mix={cmd.mix.itemText(textProps)}>
                                      {cmd
                                        .itemText(textProps)
                                        .segments.map((seg, i) =>
                                          seg.match ? (
                                            <mark key={i}>{seg.text}</mark>
                                          ) : (
                                            seg.text
                                          )
                                        )}
                                    </span>
                                  ) : (
                                    item.label
                                  )}
                                  {shortcut ? (
                                    <span
                                      class="shortcut"
                                      mix={cmd.mix.shortcut({ shortcut })}
                                    >
                                      {cmd.shortcut({ shortcut }).text}
                                    </span>
                                  ) : null}
                                </div>
                              )
                            })}
                          </div>
                        </>
                      )
                    })
                  : null}
                {themePageOpen
                  ? f.theme.map((item) => (
                      <div
                        key={item.value}
                        class="item"
                        mix={cmd.mix.item({
                          id: item.value,
                          value: item.value,
                          inPage: "theme",
                        })}
                      >
                        {item.label}
                      </div>
                    ))
                  : null}
              </>
            )}
          </div>
        </div>
        <button>After</button>
        <output role="status" aria-label="Last action">
          {action}
        </output>
        <output role="status" aria-label="Last highlight">
          {lastHighlight}
        </output>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
