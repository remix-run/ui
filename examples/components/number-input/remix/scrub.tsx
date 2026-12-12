import type { Handle } from "@remix-run/component"
import { createNumberInput } from "@ui-sdk/remix/number-input"
import { MoveHorizontal } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

const fields = [
  { label: "X position", letter: "X", defaultValue: 120 },
  { label: "Y position", letter: "Y", defaultValue: 48 },
  { label: "Width", letter: "W", defaultValue: 320, min: 0 },
  { label: "Height", letter: "H", defaultValue: 240, min: 0 },
]

function Example(handle: Handle) {
  const log = useLog(handle)
  const title = handle.id
  const controls = fields.map(({ label, letter, ...options }) => ({
    label,
    letter,
    input: createNumberInput(handle, {
      ...options,
      onValueCommit: (value) => log(`${label} ${value ?? "empty"}`),
    }),
  }))

  return () => (
    <div data-slot="card" role="group" aria-labelledby={title}>
      <h3 id={title}>Frame</h3>
      <div data-slot="grid">
        {controls.map(({ label, letter, input }) => (
          <div key={label} mix={input.mix.root()}>
            <div mix={input.mix.group()}>
              <div mix={input.mix.scrubArea({ pixelsPerStep: 1 })}>
                <span aria-hidden="true">{letter}</span>
                <span mix={input.mix.scrubAreaCursor()}>
                  <Icon icon={MoveHorizontal} />
                </span>
              </div>
              <input aria-label={label} mix={input.mix.control()} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export { Example }
