import { createCommandController, createCommand } from "@ui-sdk/remix/command"
import { ArrowLeft, Moon, Users } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

const themes = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
]
const teams = [
  { value: "design", label: "Design" },
  { value: "engineering", label: "Engineering" },
  { value: "marketing", label: "Marketing" },
]
function Example(handle: Handle) {
  const command = createCommandController()
  let pages: string[] = []
  function setPages(next: typeof pages) {
    pages = next
    update()
  }
  const commandPartsOptions = () =>
    ({
      controller: command,
      pages,
      onPagesChange: setPages,
      onAction: (value) => {
        if (value === "back") {
          command.pop()
        }
      },
    }) satisfies NonNullable<Parameters<typeof createCommand>[1]>
  const commandParts = createCommand(handle, {
    ...commandPartsOptions(),
    onChange: () => handle.update(),
  })
  function update() {
    commandParts.instance.setOptions({
      ...commandPartsOptions(),
      id: commandParts.instance.id,
    })
    handle.update()
  }
  return () => (
    <div mix={commandParts.mix.root()}>
      <div data-slot="row">
        {pages.map((page) => (
          <span key={page} data-slot="badge">
            {page}
          </span>
        ))}
      </div>
      <input
        aria-label="Search commands"
        placeholder={
          pages.length ? "Search… (Backspace to go back)" : "What do you need?"
        }
        mix={commandParts.mix.input()}
      />
      <div mix={commandParts.mix.empty()}>No results found.</div>
      <div mix={commandParts.mix.list()}>
        {commandParts.page().present ? (
          <div mix={commandParts.mix.page()}>
            <div mix={commandParts.mix.group({ id: "group-1" })}>
              <div
                mix={commandParts.mix.groupLabel({
                  id: "group-1",
                  group: "group-1",
                })}
              >
                Workspace
              </div>
              <div
                mix={commandParts.mix.item({
                  group: "group-1",
                  value: "theme",
                  page: "theme",
                })}
              >
                <span mix={commandParts.mix.itemIcon({ item: "theme" })}>
                  <Icon icon={Moon} />
                </span>
                Change theme…
              </div>
              <div
                mix={commandParts.mix.item({
                  group: "group-1",
                  value: "teams",
                  page: "teams",
                })}
              >
                <span mix={commandParts.mix.itemIcon({ item: "teams" })}>
                  <Icon icon={Users} />
                </span>
                Switch team…
              </div>
            </div>
          </div>
        ) : null}
        {commandParts.page({ value: "theme" }).present ? (
          <div mix={commandParts.mix.page({ value: "theme" })}>
            {themes.map((theme) => (
              <div
                key={theme.value}
                mix={commandParts.mix.item({ value: theme.value })}
              >
                {theme.label}
              </div>
            ))}
          </div>
        ) : null}
        {commandParts.page({ value: "teams" }).present ? (
          <div mix={commandParts.mix.page({ value: "teams" })}>
            {teams.map((team) => (
              <div
                key={team.value}
                mix={commandParts.mix.item({ value: team.value })}
              >
                {team.label}
              </div>
            ))}
          </div>
        ) : null}
        {pages.length > 0 && (
          <div mix={commandParts.mix.item({ value: "back" })}>
            <span
              mix={commandParts.mix.itemIcon({ item: "back", mirror: true })}
            >
              <Icon icon={ArrowLeft} />
            </span>
            Go back
          </div>
        )}
      </div>
    </div>
  )
}

export { Example }
