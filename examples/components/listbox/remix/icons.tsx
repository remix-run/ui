import { Icon } from "../../../shared/remix/icon"
import { Archive, ArrowRight, Mail, Pencil, Star } from "lucide"
import { createListbox } from "@ui-sdk/remix/listbox"
import { type Handle } from "remix/component"

const views = [
  { value: "inbox", label: "Inbox", icon: Mail },
  { value: "starred", label: "Starred", icon: Star },
  { value: "drafts", label: "Drafts", icon: Pencil },
  { value: "archive", label: "Archive", icon: Archive },
  { value: "next", label: "Next page", icon: ArrowRight },
]
function Example(handle: Handle) {
  const listbox = createListbox(handle, {
    defaultValue: "inbox",
  })
  return () => (
    <div aria-label="Mailbox" mix={listbox}>
      {views.map((view) => {
        const option = listbox.item({ value: view.value })
        return (
          <div key={view.value} mix={option}>
            <span
              mix={option.icon({
                mirror: view.icon === ArrowRight,
              })}
            >
              <Icon icon={view.icon} />
            </span>
            {view.label}
          </div>
        )
      })}
    </div>
  )
}

export { Example }
