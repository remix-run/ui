import { on, type Handle } from "remix/component"
import { createPopover, createPopoverController } from "@ui-sdk/remix/popover"
import { createField } from "@ui-sdk/remix/field"
import { getLog } from "../../../shared/remix/log"

type Member = { name: string; role: string }

const roles = ["Admin", "Editor", "Viewer"]

function Example(handle: Handle) {
  const log = getLog(handle)
  const field = createField(handle)
  const controller = createPopoverController<Member>()
  let members: Member[] = [
    { name: "Hollis Grant", role: "Owner" },
    { name: "Inès Moreau", role: "Editor" },
    { name: "Kofi Mensah", role: "Viewer" },
    { name: "Wren Takahashi", role: "Viewer" },
  ]
  const popover = createPopover(handle, {
    controller,
    onPayloadChange(payload) {
      if (payload) {
        log(`Editing ${payload.name}`)
      }
    },
  })
  const placement = { align: "end", sideOffset: 8 } as const

  return () => {
    const content = popover.content(placement)
    const member = content.state.payload
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <button
            type="button"
            mix={on("click", async (event) => {
              const result = await controller.open({
                payload: members[members.length - 1],
                anchor: event.currentTarget,
              })
              log(
                `Closed (${result.reason}), returned ${result.returnValue ?? "nothing"}`
              )
            })}
          >
            Edit Newest Member
          </button>
        </div>
        <ul data-slot="list">
          {members.map((member) => (
            <li key={member.name} data-slot="row">
              {member.name}
              <span data-slot="hint">{member.role}</span>
              <button
                mix={popover.trigger({
                  id: member.name,
                  payload: member,
                  disabled: member.role === "Owner",
                })}
                data-size="sm"
                data-variant="ghost"
                aria-label={`Edit ${member.name}`}
              >
                Edit
              </button>
            </li>
          ))}
        </ul>
        <div mix={content}>
          <h2 mix={popover.title()}>{member?.name}</h2>
          <p mix={popover.description()}>Roles decide what they can change.</p>
          <form
            data-slot="stack"
            method="dialog"
            mix={on("submit", (event) => {
              const submitter = event.submitter as HTMLButtonElement | null
              if (submitter?.value === "save" && member) {
                const role = String(
                  new FormData(event.currentTarget).get("role")
                )
                members = members.map((entry) =>
                  entry.name === member.name ? { ...entry, role } : entry
                )
                handle.update()
              }
            })}
          >
            <div mix={field}>
              <label mix={field.label()}>Role</label>
              <select key={member?.name} name="role" mix={field.control()}>
                {roles.map((role) => (
                  <option key={role} selected={role === member?.role}>
                    {role}
                  </option>
                ))}
              </select>
            </div>
            <div data-slot="row">
              <button type="submit" value="cancel" formNoValidate>
                Cancel
              </button>
              <button type="submit" value="save" data-variant="solid">
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
    )
  }
}

export { Example }
