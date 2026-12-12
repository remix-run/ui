import { ChevronDown } from "lucide"
import { useLog } from "../../../shared/remix/log"
import { createCollapsible } from "@ui-sdk/remix/collapsible"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

const notes = [
  "Search now matches file contents, not only names.",
  "Shared links remember the folder they were opened from.",
  "Uploads resume after the connection drops.",
]
function Example(handle: Handle) {
  const log = useLog(handle)
  const collapsible = createCollapsible(handle, {
    onOpenChangeComplete: (open) =>
      log(open ? "Finished opening" : "Finished closing"),
    onChange: () => handle.update(),
  })
  return () => (
    <div data-variant="card" mix={collapsible.mix.root()}>
      <button mix={collapsible.mix.trigger()}>
        <span data-slot="stack">
          <span>Release notes</span>
          <span data-slot="hint">Version 2.4, released October 28</span>
        </span>
        <Icon icon={ChevronDown} />
      </button>
      {collapsible.panel().present ? (
        <div mix={collapsible.mix.panel()}>
          <ul>
            {notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  )
}

export { Example }
