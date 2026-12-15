import { ChevronDown } from "lucide"
import { getLog } from "../../../shared/remix/log"
import { createCollapsible } from "@ui-sdk/remix/collapsible"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

const notes = [
  "Search now matches file contents, not only names.",
  "Shared links remember the folder they were opened from.",
  "Uploads resume after the connection drops.",
]
function Example(handle: Handle) {
  const log = getLog(handle)
  const collapsible = createCollapsible(handle, {
    onOpenChangeComplete: (open) =>
      log(open ? "Finished opening" : "Finished closing"),
  })
  return () => (
    <div data-variant="card" mix={collapsible}>
      <button mix={collapsible.trigger()}>
        <span data-slot="stack">
          <span>Release notes</span>
          <span data-slot="hint">Version 2.4, released October 28</span>
        </span>
        <Icon icon={ChevronDown} />
      </button>
      <div mix={collapsible.panel()}>
        <ul>
          {notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export { Example }
