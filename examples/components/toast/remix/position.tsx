import { on, type Handle } from "@remix-run/component"
import { createSelect } from "@ui-sdk/remix/select"
import { createToastRegion, createToaster } from "@ui-sdk/remix/toast"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const sides = [
  { value: "top", label: "Top" },
  { value: "bottom", label: "Bottom" },
] as const
const aligns = [
  { value: "start", label: "Start" },
  { value: "center", label: "Center" },
  { value: "end", label: "End" },
] as const

function Control<Value extends string>(
  handle: Handle<{
    label: string
    defaultValue: Value
    items: readonly { value: Value; label: string }[]
    change: (value: Value) => void
  }>
) {
  const { label, defaultValue, items, change } = handle.props
  const select = createSelect(handle, {
    defaultValue,
    items: [...items],
    onChange: () => handle.update(),
    onValueChange(value: unknown) {
      const chosen = items.find((item) => item.value === value)
      if (chosen) {
        change(chosen.value)
      }
    },
  })
  return () => (
    <div data-slot="stack">
      <span mix={select.mix.label()}>{label}</span>
      <button mix={select.mix.trigger()}>
        <span mix={select.mix.value()}>{select.value.label}</span>
        <Icon icon={ChevronDown} />
      </button>
      {select.content.present && (
        <div mix={select.mix.content()}>
          {items.map(({ value, label }) => {
            const indicator = { id: value, item: value }
            return (
              <div key={value} mix={select.mix.item(value, { label })}>
                {label}
                {select.itemIndicator(indicator).present && (
                  <span mix={select.mix.itemIndicator(indicator)}>
                    <Icon icon={Check} />
                  </span>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

function Example(handle: Handle) {
  const toast = createToaster<string>()
  let side: (typeof sides)[number]["value"] = "bottom"
  let align: (typeof aligns)[number]["value"] = "end"
  const region = createToastRegion(handle, {
    toaster: toast,
    side,
    align,
    onChange: () => handle.update(),
  })
  const update = () =>
    region.instance.setOptions({
      toaster: toast,
      side,
      align,
      id: region.instance.id,
    })
  handle.signal.addEventListener("abort", () => toast.dismiss(), { once: true })

  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <Control
          label="Side"
          defaultValue="bottom"
          items={sides}
          change={(next) => {
            side = next
            update()
          }}
        />
        <Control
          label="Align"
          defaultValue="end"
          items={aligns}
          change={(next) => {
            align = next
            update()
          }}
        />
      </div>
      <button
        mix={on("click", () => {
          toast("Event created", { description: "Friday, June 12 at 10:00 AM" })
        })}
      >
        Create Event
      </button>
      <section mix={region.mix.region()}>
        <ol mix={region.mix.list()}>
          {region.region.toasts.map(({ toast: item }) => (
            <li key={item.id} mix={region.mix.root({ id: item.id })}>
              <div data-slot="stack">
                <div mix={region.mix.title({ id: item.id })}>
                  {String(item.title)}
                </div>
                <div mix={region.mix.description({ id: item.id })}>
                  {String(item.description)}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}

export { Example }
