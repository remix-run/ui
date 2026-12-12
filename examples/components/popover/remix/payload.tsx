import { on, type Handle } from "@remix-run/component"
import { createPopover, createPopoverController } from "@ui-sdk/remix/popover"
import { createField } from "@ui-sdk/remix/field"
import { useLog } from "../../../shared/remix/log"

type Member = { name: string; role: string }

const roles = ["Admin", "Editor", "Viewer"]

function Example(handle: Handle) {
  const log = useLog(handle)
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
        log(`Editing ${(payload as Member).name}`)
      }
    },
    onChange: () => handle.update(),
  })
  const placement = { align: "end", sideOffset: 8 } as const

  return () => (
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
              mix={popover.mix.trigger({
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
      {popover.content(placement).present &&
        (() => {
          const member = popover.content(placement).payload as
            Member | undefined
          return (
            <div mix={popover.mix.content(placement)}>
              <h2 mix={popover.mix.title()}>{member?.name}</h2>
              <p mix={popover.mix.description()}>
                Roles decide what they can change.
              </p>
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
                <div mix={field.mix.root()}>
                  <label mix={field.mix.label()}>Role</label>
                  <select
                    key={member?.name}
                    name="role"
                    mix={field.mix.control()}
                  >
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
          )
        })()}
    </div>
  )
}

export { Example }
