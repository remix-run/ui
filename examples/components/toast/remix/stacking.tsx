import { on, type Handle } from "@remix-run/component"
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
  const region = createToastRegion(handle, {
    toaster: toast,
    maxVisible: 4,
    expanded,
    onChange: () => handle.update(),
  })
  const options = () => ({
    checked: expanded,
    onCheckedChange(next: boolean | "indeterminate") {
      expanded = next === true
      checkbox.instance.setOptions({ ...options(), id: checkbox.instance.id })
      region.instance.setOptions({
        toaster: toast,
        maxVisible: 4,
        expanded,
        id: region.instance.id,
      })
      handle.update()
    },
  })
  const checkbox = createCheckbox(handle, options())
  handle.signal.addEventListener("abort", () => toast.dismiss(), { once: true })
  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <label data-slot="label">
          <button mix={checkbox.mix.root()}>
            {checkbox.indicator.present && (
              <span mix={checkbox.mix.indicator()}>
                <Icon icon={Check} />
              </span>
            )}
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
      <section mix={region.mix.region()}>
        <ol mix={region.mix.list()}>
          {region.region.toasts.map(({ toast: item }) => (
            <li key={item.id} mix={region.mix.root({ id: item.id })}>
              <div data-slot="stack">
                <div mix={region.mix.title({ id: item.id })}>
                  {String(item.title)}
                </div>
                {item.description != null && (
                  <div mix={region.mix.description({ id: item.id })}>
                    {String(item.description)}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}

export { Example }
