import type { Handle } from "@remix-run/component"
import { createPopover } from "@ui-sdk/remix/popover"

function Example(handle: Handle) {
  const popover = createPopover(handle, { onChange: () => handle.update() })

  const shortcut = { shortcut: "mod+u" }

  return () => (
    <>
      <button mix={popover.mix.trigger(shortcut)}>
        {popover.open ? "Hide Updates" : "Show Updates"}
        <kbd mix={popover.mix.shortcut(shortcut)}>
          {popover.shortcut(shortcut).text}
        </kbd>
      </button>
      {popover.content().present && (
        <div mix={popover.mix.content()}>
          <h3 mix={popover.mix.title()}>Updates</h3>
          <p mix={popover.mix.description()}>
            Version 2.4 adds threaded comments.
          </p>
          <a href="#" mix={popover.mix.close()}>
            Read the Changelog
          </a>
        </div>
      )}
    </>
  )
}

export { Example }
