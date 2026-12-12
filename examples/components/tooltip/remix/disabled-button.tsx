import { on, type Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"
import { createTooltip } from "@ui-sdk/remix/tooltip"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)
  const field = createField(handle)
  let title = ""
  const input = createInput(handle, {
    onValueChange(value) {
      title = value
      tip.instance.setOptions({ ...options(), id: tip.instance.id })
      handle.update()
    },
  })
  const options = () => ({
    disabled: !!title.trim(),
    onPresent: () => handle.update(),
  })
  const tip = createTooltip(handle, options())
  const placement = { side: "right" } as const

  return () => (
    <div data-slot="stack">
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Post title</label>
        <input mix={[field.mix.control(), input.mix.root()]} />
      </div>
      <button
        aria-disabled={!title.trim() || undefined}
        data-variant="solid"
        mix={[
          tip.mix.trigger(),
          on("click", () => {
            if (title.trim()) {
              log(`Published “${title.trim()}”`)
            }
          }),
        ]}
      >
        Publish
      </button>
      {tip.content(placement).present && (
        <div mix={tip.mix.content(placement)}>Add a title to publish</div>
      )}
    </div>
  )
}

export { Example }
