import type { Handle } from "remix/component"
import { createPopover } from "@ui-sdk/remix/popover"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { createTextarea } from "@ui-sdk/remix/textarea"

const modes = [
  { value: "false", label: "Non-modal" },
  { value: "trap-focus", label: "Trap focus" },
  { value: "true", label: "Modal" },
]

type Mode = "false" | "trap-focus" | "true"

const notes = {
  false: "Tab can leave, and focus leaving closes it.",
  "trap-focus": "Tab stays inside. The page still scrolls and takes clicks.",
  true: "Tab stays inside. The page is inert and doesn't scroll.",
}

function Choice(
  handle: Handle<{
    label: string
    items: { value: string; label: string }[]
    value: string
    onSelect: (value: string) => void
  }>
) {
  const field = createField(handle)
  const select = createSelect(handle, {
    items: handle.props.items,
    defaultValue: handle.props.value,
    onValueChange(next) {
      if (typeof next === "string") {
        handle.props.onSelect(next)
      }
    },
  })
  return () => {
    const { items, label } = handle.props
    select.setOptions({ items })
    const selectValue = select.value()
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>{label}</label>
          <button mix={select.trigger()}>
            <span mix={selectValue}>{selectValue.state.label}</span>
            <Icon icon={ChevronDown} />
          </button>
          <div mix={select.content()}>
            {items.map((item) => {
              const option = select.item(item)
              return (
                <div key={item.value} mix={option}>
                  {item.label}
                  <span mix={option.indicator()}>
                    <Icon icon={Check} />
                  </span>
                </div>
              )
            })}
          </div>
        </field.Context>
      </div>
    )
  }
}

function Example(handle: Handle) {
  const field = createField(handle)
  const comment = createTextarea(handle, { defaultValue: "Looks good to me." })
  let mode: Mode = "false"
  const popover = createPopover(handle, {
    modal: false,
  })

  return () => {
    popover.setOptions({
      modal: mode === "trap-focus" ? mode : mode === "true",
    })
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <Choice
            label="Modal"
            items={modes}
            value={mode}
            onSelect={(next) => {
              mode = next as Mode
              handle.update()
            }}
          />
        </div>
        <button mix={popover.trigger()}>Add Comment</button>
        <div mix={popover.content()}>
          <h2 mix={popover.title()}>Add a comment</h2>
          <p mix={popover.description()}>{notes[mode]}</p>
          <div mix={field}>
            <field.Context>
              <label mix={field.label()}>Comment</label>
              <textarea mix={comment} />
            </field.Context>
          </div>
          <div data-slot="row">
            <button mix={popover.close()}>Cancel</button>
            <button data-variant="solid" mix={popover.close()}>
              Comment
            </button>
          </div>
        </div>
      </div>
    )
  }
}

export { Example }
