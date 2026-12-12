import { ref, type Handle } from "@remix-run/component"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { createTooltip } from "@ui-sdk/remix/tooltip"
import { Check } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)
  let open = false
  let controls: HTMLDivElement | undefined
  const controlsRef = ref((element: HTMLDivElement) => {
    controls = element
  })

  function setOpen(next: boolean) {
    open = next
    checkbox.instance.setOptions({
      ...checkboxOptions(),
      id: checkbox.instance.id,
    })
    tip.instance.setOptions({ ...tipOptions(), id: tip.instance.id })
    handle.update()
  }

  const checkboxOptions = () =>
    ({
      checked: open,
      onCheckedChange: (next) => setOpen(next === true),
    }) satisfies NonNullable<Parameters<typeof createCheckbox>[1]>
  const checkbox = createCheckbox(handle, checkboxOptions())
  const tipOptions = () =>
    ({
      open,
      onPresent: () => handle.update(),
      onOpenChange(next, details) {
        const target = details.event?.target
        if (
          target instanceof Node &&
          controls?.contains(target) &&
          details.reason !== "escape-key"
        ) {
          return details.cancel()
        }
        setOpen(next)
        log(`${next ? "Opened" : "Closed"} (${details.reason})`)
      },
    }) satisfies NonNullable<Parameters<typeof createTooltip>[1]>
  const tip = createTooltip(handle, tipOptions())

  return () => (
    <div data-slot="stack">
      <div data-slot="controls" mix={controlsRef}>
        <label data-slot="label">
          <button type="button" mix={checkbox.mix.root()}>
            {checkbox.indicator.present && (
              <span mix={checkbox.mix.indicator()}>
                <Icon icon={Check} />
              </span>
            )}
          </button>
          Open
        </label>
      </div>
      <button mix={tip.mix.trigger()}>Export</button>
      {tip.content.present && (
        <div mix={tip.mix.content()}>Download as CSV</div>
      )}
    </div>
  )
}

export { Example }
