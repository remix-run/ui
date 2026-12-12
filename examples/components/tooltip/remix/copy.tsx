import { on, type Handle } from "@remix-run/component"
import { createTooltip } from "@ui-sdk/remix/tooltip"
import { Check, Copy } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const command = "npm install @ui-sdk/remix"

function Example(handle: Handle) {
  let copied = false
  const tip = createTooltip(handle, {
    closeOnPress: false,
    onPresent: () => handle.update(),
    onOpenChangeComplete(open) {
      if (!open && copied) {
        copied = false
        handle.update()
      }
    },
  })
  return () => (
    <div data-slot="row">
      <code>{command}</code>
      <button
        aria-label={copied ? "Copied" : "Copy"}
        mix={[
          tip.mix.trigger(),
          on("click", () => {
            navigator.clipboard?.writeText(command).catch(() => {})
            copied = true
            handle.update()
          }),
        ]}
      >
        <Icon icon={copied ? Check : Copy} />
      </button>
      {tip.content.present && (
        <div mix={tip.mix.content()}>{copied ? "Copied" : "Copy"}</div>
      )}
    </div>
  )
}

export { Example }
