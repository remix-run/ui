import { on, ref, type Handle } from "remix/component"
import { createPopover } from "@ui-sdk/remix/popover"
import { CircleQuestionMark } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const sides = [
  { value: "top", label: "Top" },
  { value: "right", label: "Right" },
  { value: "bottom", label: "Bottom" },
  { value: "left", label: "Left" },
] as const
type Side = (typeof sides)[number]["value"]

function Example(handle: Handle) {
  let open = false
  let controls: HTMLDivElement | undefined
  const controlsRef = ref((node: HTMLDivElement) => {
    controls = node
  })

  const popover = createPopover(handle, {
    open,
    onOpenChange(next, details) {
      const target = details.event?.target
      if (
        target instanceof Node &&
        controls?.contains(target) &&
        details.reason !== "escape-key"
      ) {
        details.cancel()
        return
      }
      open = next
      handle.update()
    },
  })
  let side: Side = "bottom"

  return () => {
    popover.setOptions({ open })
    return (
      <div data-slot="stack">
        <div
          data-slot="controls"
          role="group"
          aria-label="Side"
          mix={controlsRef}
        >
          {sides.map((option) => (
            <button
              key={option.value}
              type="button"
              data-size="sm"
              aria-pressed={side === option.value}
              mix={on("click", () => {
                side = option.value
                handle.update()
              })}
            >
              {option.label}
            </button>
          ))}
        </div>
        <button aria-label="Help" mix={popover.trigger()}>
          <Icon icon={CircleQuestionMark} />
        </button>
        <div mix={popover.content({ side, sideOffset: 10, arrowPadding: 12 })}>
          <div mix={popover.arrow()} />
          <h2 mix={popover.title()}>Keyboard shortcuts</h2>
          <p mix={popover.description()}>Press ? anywhere to see them all.</p>
        </div>
      </div>
    )
  }
}

export { Example }
