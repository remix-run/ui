import {
  createCollapsibleController,
  createCollapsible,
} from "@ui-sdk/remix/collapsible"
import { ChevronDown } from "lucide"
import { useLog } from "../../../shared/remix/log"
import { Icon } from "../../../shared/remix/icon"
import { on, type Handle } from "@remix-run/component"

const recoveryCodes = ["7KQ2-M9XD", "P4TR-8HZC", "W3NB-6JUE", "C5YF-2LSA"]
function Example(handle: Handle) {
  const log = useLog(handle)
  const controller = createCollapsibleController()
  let open = false
  function setOpen(next: typeof open) {
    open = next
    update()
  }
  const collapsibleOptions = () =>
    ({
      open,
      onOpenChange: (next, details) => {
        setOpen(next)
        log(`${next ? "Opened" : "Closed"} (${details.reason})`)
      },
      controller,
    }) satisfies NonNullable<Parameters<typeof createCollapsible>[1]>
  const collapsible = createCollapsible(handle, {
    ...collapsibleOptions(),
    onChange: () => handle.update(),
  })
  function update() {
    collapsible.instance.setOptions({
      ...collapsibleOptions(),
      id: collapsible.instance.id,
    })
    handle.update()
  }
  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <button
          type="button"
          mix={on("click", () => {
            controller.toggle()
          })}
        >
          Toggle
        </button>
      </div>
      <div data-variant="card" mix={collapsible.mix.root()}>
        <button mix={collapsible.mix.trigger()}>
          <span data-slot="stack">
            <span>Recovery codes</span>
            <span data-slot="hint">Each code signs you in once</span>
          </span>
          <Icon icon={ChevronDown} />
        </button>
        {collapsible.panel().present ? (
          <div mix={collapsible.mix.panel()}>
            <div data-slot="stack">
              <ul>
                {recoveryCodes.map((code) => (
                  <li key={code}>{code}</li>
                ))}
              </ul>
              <button
                type="button"
                mix={on("click", () => {
                  controller.close()
                })}
              >
                Done
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}

export { Example }
