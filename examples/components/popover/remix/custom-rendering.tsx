import type { Handle } from "remix/component"
import { createPopover } from "@ui-sdk/remix/popover"

function Example(handle: Handle) {
  const popover = createPopover(handle)

  const shortcut = { shortcut: "mod+u" }

  return () => {
    const popoverShortcut = popover.shortcut(shortcut)
    return (
      <>
        <button mix={popover.trigger(shortcut)}>
          {popover.state.open ? "Hide Updates" : "Show Updates"}
          <kbd mix={popoverShortcut}>{popoverShortcut.state.text}</kbd>
        </button>
        <div mix={popover.content()}>
          <h3 mix={popover.title()}>Updates</h3>
          <p mix={popover.description()}>Version 2.4 adds threaded comments.</p>
          <a href="#" mix={popover.close()}>
            Read the Changelog
          </a>
        </div>
      </>
    )
  }
}

export { Example }
