import { createCommandController, createCommand } from "@ui-sdk/remix/command"
import { ArrowLeft, Moon, Users } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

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
  const controller = createCommandController()
  let pages: string[] = []

  const command = createCommand(handle, {
    controller,
    pages,
    onPagesChange: (next) => {
      pages = next
      handle.update()
    },
    onAction: (value) => {
      if (value === "back") {
        controller.pop()
      }
    },
  })
  return () => {
    command.setOptions({ pages })
    const group = command.group({ id: "group-1" })
    const themeItem = group.item({
      value: "theme",
      page: "theme",
    })
    const teamsItem = group.item({
      value: "teams",
      page: "teams",
    })
    const back = command.item({ value: "back" })
    const rootPage = command.page()
    const themePage = command.page({ value: "theme" })
    const teamsPage = command.page({ value: "teams" })
    return (
      <div mix={command}>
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
            pages.length
              ? "Search… (Backspace to go back)"
              : "What do you need?"
          }
          mix={command.input()}
        />
        <div mix={command.empty()}>No results found.</div>
        <div mix={command.list()}>
          {rootPage.present ? (
            <div mix={rootPage}>
              <div mix={group}>
                <div mix={group.label()}>Workspace</div>
                <div mix={themeItem}>
                  <span mix={themeItem.icon()}>
                    <Icon icon={Moon} />
                  </span>
                  Change theme…
                </div>
                <div mix={teamsItem}>
                  <span mix={teamsItem.icon()}>
                    <Icon icon={Users} />
                  </span>
                  Switch team…
                </div>
              </div>
            </div>
          ) : null}
          {themePage.present ? (
            <div mix={themePage}>
              {themes.map((theme) => (
                <div
                  key={theme.value}
                  mix={themePage.item({ value: theme.value })}
                >
                  {theme.label}
                </div>
              ))}
            </div>
          ) : null}
          {teamsPage.present ? (
            <div mix={teamsPage}>
              {teams.map((team) => (
                <div
                  key={team.value}
                  mix={teamsPage.item({ value: team.value })}
                >
                  {team.label}
                </div>
              ))}
            </div>
          ) : null}
          {pages.length > 0 && (
            <div mix={back}>
              <span mix={back.icon({ mirror: true })}>
                <Icon icon={ArrowLeft} />
              </span>
              Go back
            </div>
          )}
        </div>
      </div>
    )
  }
}

export { Example }
