import type { Handle } from "@remix-run/component"
import { createTooltip, createTooltipController } from "@ui-sdk/remix/tooltip"
import { Bold, Italic, Underline } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const formats = [
  { icon: Bold, label: "Bold" },
  { icon: Italic, label: "Italic" },
  { icon: Underline, label: "Underline" },
]

function Example(handle: Handle) {
  const controller = createTooltipController<string>()
  const tip = createTooltip(handle, {
    controller,
    onChange: () => handle.update(),
  })
  return () => (
    <div data-slot="row" role="group" aria-label="Formatting">
      {formats.map(({ icon, label }) => (
        <button
          key={label}
          aria-label={label}
          mix={tip.mix.trigger({ id: label, payload: label })}
        >
          <Icon icon={icon} />
        </button>
      ))}
      {tip.content.present && (
        <div mix={tip.mix.content()}>{String(tip.content.payload ?? "")}</div>
      )}
    </div>
  )
}

export { Example }
