import { createRoot, type Handle } from "remix/component"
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
  })

  function renderDataCommands(entries: CommandData, group?: string) {
    return entries.map((entry, index) => {
      if (typeof entry !== "string" && "type" in entry) {
        if (entry.type === "separator") {
          return (
            <div
              key={`separator-${index}`}
              class="separator"
              mix={cmd.separator()}
            />
          )
        }
        const groupId = `group-${entry.label ?? index}`
        const section = cmd.group({ id: groupId })
        return (
          <div key={groupId} mix={section}>
            {entry.label ? (
              <div class="label" mix={section.label()}>
                {entry.label}
              </div>
            ) : null}
            {renderDataCommands(entry.items, groupId)}
          </div>
        )
      }
      const item: CommandDataItem =
        typeof entry === "string" ? { value: entry, label: entry } : entry
      const option = cmd.item({
        id: item.value,
        value: item.value,
        label: item.label,
        keywords: item.keywords,
        disabled: item.disabled,
        shortcut: item.shortcut,
        group,
        data: true,
      })
      const text = option.text({ text: item.label ?? item.value })
      const cmdShortcut = cmd.shortcut({ shortcut: item.shortcut })

      return (
        <div key={item.value} class="item" mix={option}>
          {highlight ? (
            <span mix={text}>
              {text.state.segments.map((seg, i) =>
                seg.match ? <mark key={i}>{seg.text}</mark> : seg.text
              )}
            </span>
          ) : (
            item.label
          )}
          {item.shortcut ? (
            <span class="shortcut" mix={cmdShortcut}>
              {cmdShortcut.state.text}
            </span>
          ) : null}
        </div>
      )
    })
  }

  return () => {
    const cmdEmpty = cmd.empty()
    const cmdStatus = cmd.status()
    const firstPageOpen = cmd.page({ value: undefined }).present
    const themePageOpen = cmd.page({ value: "theme" }).present
    const cmdList = cmd.list()
    return (
      <div class="fixture">
        <button>Before</button>
        <div class="command" mix={cmd.root()}>
          <input class="input" aria-label={f.input} mix={cmd.input()} />
          <div class="empty" mix={cmdEmpty}>
            {cmdEmpty.state.empty ? f.empty : null}
          </div>
          <div class="status" mix={cmdStatus}>
            {cmdStatus.state.loading ? "Loading…" : ""}
          </div>
          <div class="command-list" mix={cmdList}>
            {items ? (
              renderDataCommands(cmdList.state.items as CommandData)
            ) : (
              <>
                {firstPageOpen
                  ? f.groups.map((group, groupIndex) => {
                      const groupId = `group-${group.label}`
                      const section = cmd.group({ id: groupId })
                      return (
                        <>
                          {groupIndex > 0 ? (
                            <div class="separator" mix={cmd.separator()} />
                          ) : null}
                          <div key={group.label} mix={section}>
                            <div class="label" mix={section.label()}>
                              {group.label}
                            </div>
                            {group.items.map((item, itemIndex) => {
                              const key = unvalued
                                ? `unvalued-${groupIndex}-${itemIndex}`
                                : item.value
                              const shortcut =
                                "shortcut" in item ? item.shortcut : undefined
                              const option = section.item({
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
                                page: "page" in item ? item.page : undefined,
                                inPage: null,
                              })
                              const text = option.text({
                                text: item.label,
                              })
                              const cmdShortcut = cmd.shortcut({ shortcut })

                              return (
                                <div key={item.value} class="item" mix={option}>
                                  {highlight ? (
                                    <span mix={text}>
                                      {text.state.segments.map((seg, i) =>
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
                                    <span class="shortcut" mix={cmdShortcut}>
                                      {cmdShortcut.state.text}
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
                        mix={cmd.item({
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
