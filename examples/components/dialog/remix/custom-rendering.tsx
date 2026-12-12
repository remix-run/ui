import type { Handle } from "@remix-run/component"
import { createDialog } from "@ui-sdk/remix/dialog"

function Example(handle: Handle) {
  const details = createDialog(handle, { onChange: () => handle.update() })

  return () => (
    <>
      <button mix={details.mix.trigger({ shortcut: "mod+i" })}>
        {details.trigger.open ? "Viewing" : "View Details"}
        <kbd mix={details.mix.shortcut()} />
      </button>
      {details.backdrop.present && <div mix={details.mix.backdrop()} />}
      {details.content.present && (
        <div mix={details.mix.content()}>
          <div data-slot="stack">
            <h3 mix={details.mix.title()}>Details</h3>
            <p mix={details.mix.description()}>
              {details.content.nested
                ? "Opened from another dialog."
                : "Quarterly report, updated today."}
            </p>
          </div>
          <div data-slot="row">
            <button mix={details.mix.close()}>Close</button>
            <a
              href="https://example.com/details"
              data-variant="solid"
              mix={details.mix.close()}
            >
              Open the Full Page
            </a>
          </div>
        </div>
      )}
    </>
  )
}

export { Example }
