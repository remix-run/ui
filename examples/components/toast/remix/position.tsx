import { on, type Handle } from "remix/component"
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
  const select = createSelect(handle, {
    defaultValue: handle.props.defaultValue,
    items: [...handle.props.items],
    onValueChange(value) {
      const chosen = handle.props.items.find((item) => item.value === value)
      if (chosen) {
        handle.props.change(chosen.value)
      }
    },
  })
  return () => {
    const { label, items } = handle.props
    select.setOptions({ items: [...items] })
    const selectValue = select.value()
    return (
      <div data-slot="stack">
        <span mix={select.label()}>{label}</span>
        <button mix={select.trigger()}>
          <span mix={selectValue}>{selectValue.state.label}</span>
          <Icon icon={ChevronDown} />
        </button>
        <div mix={select.content()}>
          {items.map(({ value, label }) => {
            const option = select.item({ value, label })
            return (
              <div key={value} mix={option}>
                {label}
                <span mix={option.indicator()}>
                  <Icon icon={Check} />
                </span>
              </div>
            )
          })}
        </div>
      </div>
    )
  }
}

function Example(handle: Handle) {
  const toast = createToaster<string>()
  let side: (typeof sides)[number]["value"] = "bottom"
  let align: (typeof aligns)[number]["value"] = "end"
  const toasts = createToastRegion(handle, {
    toaster: toast,
    side,
    align,
  })
  handle.signal.addEventListener("abort", () => toast.dismiss(), { once: true })

  return () => {
    toasts.setOptions({ side, align })
    const region = toasts.region()
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <Control
            label="Side"
            defaultValue="bottom"
            items={sides}
            change={(next) => {
              side = next
              handle.update()
            }}
          />
          <Control
            label="Align"
            defaultValue="end"
            items={aligns}
            change={(next) => {
              align = next
              handle.update()
            }}
          />
        </div>
        <button
          mix={on("click", () => {
            toast("Event created", {
              description: "Friday, June 12 at 10:00 AM",
            })
          })}
        >
          Create Event
        </button>
        <section mix={region}>
          <ol mix={toasts.list()}>
            {region.state.toasts.map(({ toast: item }) => {
              const root = toasts.root({ id: item.id })
              return (
                <li key={item.id} mix={root}>
                  <div data-slot="stack">
                    <div mix={root.title()}>{item.title}</div>
                    <div mix={root.description()}>{item.description}</div>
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
