import { on, type Handle } from "remix/component"
import { createPopover } from "@ui-sdk/remix/popover"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  const popover = createPopover(handle, {
    openOnHover: true,
    delay: 200,
    closeDelay: 150,
  })
  const placement = { sideOffset: 8 }

  return () => (
    <>
      <button mix={popover.trigger()}>@kofi</button>
      <div mix={popover.content(placement)}>
        <div mix={popover.arrow()} />
        <h2 mix={popover.title()}>Kofi Mensah</h2>
        <p mix={popover.description()}>Engineering manager, platform team.</p>
        <div data-slot="row">
          <button
            type="button"
            data-size="sm"
            data-variant="solid"
            mix={on("click", () => log("Followed @kofi"))}
          >
            Follow
          </button>
        </div>
      </div>
    </>
  )
}

export { Example }
