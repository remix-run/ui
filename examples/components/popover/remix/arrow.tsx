import { on, ref, type Handle } from "@remix-run/component"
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
  const options = () => ({
    open,
    onOpenChange(
      next: boolean,
      details: { event?: Event; reason: string; cancel: () => void }
    ) {
      const target = details.event?.target
      if (
        target instanceof Node &&
        controls?.contains(target) &&
        details.reason !== "escape-key"
      ) {
        details.cancel()
        return
      }
      setOpen(next)
    },
  })
  const popover = createPopover(handle, {
    ...options(),
    onPresent: () => handle.update(),
  })
  function setOpen(next: boolean) {
    open = next
    popover.instance.setOptions({ ...options(), id: popover.instance.id })
  }
  let side: Side = "bottom"
  const placement = () => ({ side, sideOffset: 10, arrowPadding: 12 })

  return () => (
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
      <button aria-label="Help" mix={popover.mix.trigger()}>
        <Icon icon={CircleQuestionMark} />
      </button>
      {popover.content(placement()).present && (
        <div mix={popover.mix.content(placement())}>
          <div mix={popover.mix.arrow()} />
          <h2 mix={popover.mix.title()}>Keyboard shortcuts</h2>
          <p mix={popover.mix.description()}>
            Press ? anywhere to see them all.
          </p>
        </div>
      )}
    </div>
  )
}

export { Example }
