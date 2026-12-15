import type { Handle } from "remix/component"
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
  })
  return () => {
    const content = tip.content()
    return (
      <div data-slot="row" role="group" aria-label="Formatting">
        {formats.map(({ icon, label }) => (
          <button
            key={label}
            aria-label={label}
            mix={tip.trigger({ id: label, payload: label })}
          >
            <Icon icon={icon} />
          </button>
        ))}
        <div mix={content}>{content.state.payload}</div>
      </div>
    )
  }
}

export { Example }
