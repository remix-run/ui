import { createRoot, on, type Handle } from "remix/component"
import { createInput, createInputGroup } from "@ui-sdk/remix/input"

function Fixture(handle: Handle) {
  let value = ""
  const stop = new URLSearchParams(location.search).has("stop")

  const group = createInputGroup(handle)

  const inputOpts = () => ({
    value,
    onValueChange: (next: string) => {
      value = next
      handle.update()
    },
  })
  const input = createInput(handle, inputOpts())

  return () => {
    input.setOptions(inputOpts())
    const groupPart = group.group()
    return (
      <div class="fixture">
        <button>Before</button>
        <div mix={groupPart}>
          <input
            aria-label="Name"
            class={groupPart.state.filled ? "filled" : "empty"}
            mix={[
              input.root(),
              on("input", (event) => {
                if (stop) {
                  event.stopPropagation()
                }
              }),
            ]}
          />
        </div>
        <output>{value}</output>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
