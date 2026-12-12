import { Icon } from "../../../shared/remix/icon"
import { Archive, Clock, File, Pencil, Reply, Star } from "lucide"
import { createAutocomplete } from "@ui-sdk/remix/autocomplete"
import { type Handle } from "@remix-run/component"

const mailSearches = [
  { value: "Starred", icon: Star },
  { value: "Drafts", icon: Pencil },
  { value: "Replies", icon: Reply, mirror: true },
  { value: "Attachments", icon: File },
  { value: "Archived", icon: Archive },
  { value: "Scheduled", icon: Clock },
]
function Example(handle: Handle) {
  const autocomplete = createAutocomplete(handle, {
    onChange: () => handle.update(),
  })
  return () => (
    <>
      <input
        type="search"
        aria-label="Search mail"
        placeholder="Search mail…"
        mix={autocomplete.mix.input()}
      />
      {autocomplete.content().present ? (
        <div mix={autocomplete.mix.content()}>
          <div mix={autocomplete.mix.empty()}>No searches found.</div>
          <div mix={autocomplete.mix.list()}>
            {mailSearches.map((search) => (
              <div
                key={search.value}
                mix={autocomplete.mix.item({ value: search.value })}
              >
                <span
                  mix={autocomplete.mix.itemIcon({
                    item: search.value,
                    mirror: search.mirror,
                  })}
                >
                  <Icon icon={search.icon} />
                </span>
                {search.value}
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </>
  )
}

export { Example }
