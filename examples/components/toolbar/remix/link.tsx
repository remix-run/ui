import { on, type Handle } from "@remix-run/component"
import { createToolbar } from "@ui-sdk/remix/toolbar"
import { Check, MessageSquare } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"
function Example(handle: Handle) {
  const log = useLog(handle)
  const toolbar = createToolbar(handle)
  function follow(event: MouseEvent) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }
    event.preventDefault()
    if (event.currentTarget instanceof HTMLAnchorElement) {
      log(`Opened ${event.currentTarget.textContent}`)
    }
  }
  return () => (
    <div aria-label="Pull request" mix={toolbar.mix.root()}>
      <button
        aria-label="Approve"
        mix={[toolbar.mix.button(), on("click", () => log("Approved"))]}
      >
        <Icon icon={Check} />
      </button>
      <button
        aria-label="Comment"
        mix={[toolbar.mix.button(), on("click", () => log("Comment"))]}
      >
        <Icon icon={MessageSquare} />
      </button>
      <div mix={toolbar.mix.separator()} />
      <a
        href="#files"
        mix={[
          toolbar.mix.link(),
          on<HTMLAnchorElement, "click">("click", follow),
        ]}
      >
        Files Changed
      </a>
      <a
        href="#checks"
        mix={[
          toolbar.mix.link(),
          on<HTMLAnchorElement, "click">("click", follow),
        ]}
      >
        Checks
      </a>
    </div>
  )
}

export { Example }
