import { Icon } from "../../../shared/remix/icon"
import { Archive, Clock, File, Pencil, Reply, Star } from "lucide"
import { createAutocomplete } from "@ui-sdk/remix/autocomplete"
import { type Handle } from "remix/component"

const mailSearches = [
  { value: "Starred", icon: Star },
  { value: "Drafts", icon: Pencil },
  { value: "Replies", icon: Reply, mirror: true },
  { value: "Attachments", icon: File },
  { value: "Archived", icon: Archive },
  { value: "Scheduled", icon: Clock },
]
function Example(handle: Handle) {
  const autocomplete = createAutocomplete(handle)
  return () => (
    <>
      <input
        type="search"
        aria-label="Search mail"
        placeholder="Search mail…"
        mix={autocomplete.input()}
      />
      <div mix={autocomplete.content()}>
        <div mix={autocomplete.empty()}>No searches found.</div>
        <div mix={autocomplete.list()}>
          {mailSearches.map((search) => {
            const option = autocomplete.item({ value: search.value })
            return (
              <div key={search.value} mix={option}>
                <span mix={option.icon({ mirror: search.mirror })}>
                  <Icon icon={search.icon} />
                </span>
                {search.value}
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}

export { Example }
