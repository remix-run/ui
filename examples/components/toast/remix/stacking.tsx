import { on, type Handle } from "remix/component"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { createToastRegion, createToaster } from "@ui-sdk/remix/toast"
import { Check } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const notifications = [
  { title: "Event created", description: "Friday, June 12 at 10:00 AM" },
  { title: "Message sent" },
  {
    title: "Hollis Grant joined",
    description: "They can now edit the Launch plan and see its comments.",
  },
  { title: "Changes saved" },
  { title: "Invoice sent", description: "Inès Moreau · $240.00" },
  { title: "Photos uploaded", description: "12 photos added to Summer trip" },
]

function Example(handle: Handle) {
  const toast = createToaster<string>()
  let expanded = false
  let count = 0
  const toasts = createToastRegion(handle, {
    toaster: toast,
    maxVisible: 4,
    expanded,
  })

  const checkbox = createCheckbox(handle, {
    checked: expanded,
    onCheckedChange(next) {
      expanded = next === true
      handle.update()
    },
  })
  handle.signal.addEventListener("abort", () => toast.dismiss(), { once: true })
  return () => {
    toasts.setOptions({ expanded })
    checkbox.setOptions({ checked: expanded })
    const region = toasts.region()
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <label data-slot="label">
            <button mix={checkbox}>
              <span mix={checkbox.indicator()}>
                <Icon icon={Check} />
              </span>
            </button>
            Always expanded
          </label>
        </div>
        <button
          mix={on("click", () => {
            toast(notifications[count++ % notifications.length])
          })}
        >
          Add Toast
        </button>
        <section mix={region}>
          <ol mix={toasts.list()}>
            {region.state.toasts.map(({ toast: item }) => {
              const root = toasts.root({ id: item.id })
              return (
                <li key={item.id} mix={root}>
                  <div data-slot="stack">
                    <div mix={root.title()}>{item.title}</div>
                    {item.description != null && (
                      <div mix={root.description()}>{item.description}</div>
                    )}
                  </div>
                </li>
              )
            })}
          </ol>
        </section>
      </div>
    )
  }
}

export { Example }
