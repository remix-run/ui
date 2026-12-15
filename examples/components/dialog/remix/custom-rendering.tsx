import type { Handle } from "remix/component"
import { createDialog } from "@ui-sdk/remix/dialog"

function Example(handle: Handle) {
  const details = createDialog(handle)
  const trigger = details.trigger({ shortcut: "mod+i" })

  return () => {
    const content = details.content()
    return (
      <>
        <button mix={trigger}>
          {trigger.state.open ? "Viewing" : "View Details"}
          <kbd mix={details.shortcut()} />
        </button>
        <div mix={details.backdrop()} />
        <div mix={content}>
          <div data-slot="stack">
            <h3 mix={details.title()}>Details</h3>
            <p mix={details.description()}>
              {content.state.nested
                ? "Opened from another dialog."
                : "Quarterly report, updated today."}
            </p>
          </div>
          <div data-slot="row">
            <button mix={details.close()}>Close</button>
            <a
              href="https://example.com/details"
              data-variant="solid"
              mix={details.close()}
            >
              Open the Full Page
            </a>
          </div>
        </div>
      </>
    )
  }
}

export { Example }
