import { ref, type Handle } from "@remix-run/component"
import { createPopover } from "@ui-sdk/remix/popover"
import { createField } from "@ui-sdk/remix/field"
import { input } from "@ui-sdk/remix/input"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { Check } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)
  const field = createField(handle)
  const checkOptions = () => ({
    checked: open,
    onCheckedChange: (next: boolean | "indeterminate") =>
      setOpen(next === true),
  })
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
      log(`${next ? "Opened" : "Closed"} (${details.reason})`)
    },
  })
  const popover = createPopover(handle, {
    ...options(),
    onPresent: () => handle.update(),
  })
  function setOpen(next: boolean) {
    open = next
    popover.instance.setOptions({ ...options(), id: popover.instance.id })
    checkbox.instance.setOptions({
      ...checkOptions(),
      id: checkbox.instance.id,
    })
  }
  const checkbox = createCheckbox(handle, {
    ...checkOptions(),
    onChange: () => handle.update(),
  })

  return () => (
    <div data-slot="stack">
      <div data-slot="controls" mix={controlsRef}>
        <label data-slot="label">
          <button mix={checkbox.mix.root()}>
            {checkbox.indicator.present && (
              <span mix={checkbox.mix.indicator()}>
                <Icon icon={Check} />
              </span>
            )}
          </button>
          Open
        </label>
      </div>
      <button mix={popover.mix.trigger()}>Set Status</button>
      {popover.content().present && (
        <div mix={popover.mix.content()}>
          <h2 mix={popover.mix.title()}>Set a status</h2>
          <p mix={popover.mix.description()}>
            Your team sees it next to your name.
          </p>
          <div mix={field.mix.root()}>
            <label mix={field.mix.label()}>Status</label>
            <input
              mix={[
                field.mix.control(),
                input({ defaultValue: "In a meeting" }),
              ]}
            />
          </div>
          <div data-slot="row">
            <button mix={popover.mix.close()}>Cancel</button>
            <button data-variant="solid" mix={popover.mix.close()}>
              Save
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export { Example }
