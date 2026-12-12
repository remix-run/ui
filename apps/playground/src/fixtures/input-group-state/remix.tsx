import { createRoot, on, type Handle } from "@remix-run/component"
import { createInput, createInputGroup } from "@ui-sdk/remix/input"

function Fixture(handle: Handle) {
  let value = ""
  let syncing = false
  const stop = new URLSearchParams(location.search).has("stop")

  const group = createInputGroup(handle, {
    onChange: () => {
      if (!syncing) {
        handle.update()
      }
    },
  })

  const inputOpts = () => ({
    value,
    onValueChange: (next: string) => {
      value = next
      handle.update()
    },
  })
  const input = createInput(handle, inputOpts())

  return () => {
    syncing = true
    try {
      input.instance.setOptions({ ...inputOpts(), id: input.instance.id })
    } finally {
      syncing = false
    }
    return (
      <div class="fixture">
        <button>Before</button>
        <div mix={group.mix.group()}>
          <input
            aria-label="Name"
            class={group.group.filled ? "filled" : "empty"}
            mix={[
              input.mix.root(),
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
