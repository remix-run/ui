import { on, type Handle } from "@remix-run/component"
import { createPopover } from "@ui-sdk/remix/popover"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)
  const popover = createPopover(handle, {
    openOnHover: true,
    delay: 200,
    closeDelay: 150,
    onPresent: () => handle.update(),
  })
  const placement = { sideOffset: 8 }

  return () => (
    <>
      <button mix={popover.mix.trigger()}>@kofi</button>
      {popover.content(placement).present && (
        <div mix={popover.mix.content(placement)}>
          <div mix={popover.mix.arrow()} />
          <h2 mix={popover.mix.title()}>Kofi Mensah</h2>
          <p mix={popover.mix.description()}>
            Engineering manager, platform team.
          </p>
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
      )}
    </>
  )
}

export { Example }
