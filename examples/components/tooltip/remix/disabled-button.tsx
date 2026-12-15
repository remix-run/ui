import { on, type Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"
import { createTooltip } from "@ui-sdk/remix/tooltip"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  const field = createField(handle)
  let title = ""
  const input = createInput(handle, {
    onValueChange(value) {
      title = value
      handle.update()
    },
  })

  const tip = createTooltip(handle, {
    disabled: !!title.trim(),
  })
  const placement = { side: "right" } as const

  return () => {
    tip.setOptions({ disabled: !!title.trim() })
    return (
      <div data-slot="stack">
        <div mix={field}>
          <field.Context>
            <label mix={field.label()}>Post title</label>
            <input mix={input} />
          </field.Context>
        </div>
        <button
          aria-disabled={!title.trim() || undefined}
          data-variant="solid"
          mix={[
            tip.trigger(),
            on("click", () => {
              if (title.trim()) {
                log(`Published “${title.trim()}”`)
              }
            }),
          ]}
        >
          Publish
        </button>
        <div mix={tip.content(placement)}>Add a title to publish</div>
      </div>
    )
  }
}

export { Example }
