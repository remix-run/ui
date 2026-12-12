import type { Handle } from "@remix-run/component"
import { createPopover } from "@ui-sdk/remix/popover"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { textarea } from "@ui-sdk/remix/textarea"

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
  const { items, value, onSelect } = handle.props
  const select = createSelect(handle, {
    items,
    defaultValue: value,
    onValueChange(next) {
      if (typeof next === "string") {
        onSelect(next)
      }
    },
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>{handle.props.label}</label>
      <button mix={[field.mix.control(), select.mix.trigger()]}>
        <span mix={select.mix.value()}>{select.value.label}</span>
        <Icon icon={ChevronDown} />
      </button>
      {select.content.present && (
        <div mix={select.mix.content()}>
          {items.map((item) => (
            <div key={item.value} mix={select.mix.item(item)}>
              {item.label}
              {select.itemIndicator({ item: item.value }).present && (
                <span mix={select.mix.itemIndicator({ item: item.value })}>
                  <Icon icon={Check} />
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function Example(handle: Handle) {
  const field = createField(handle)
  let mode: Mode = "false"
  const popover = createPopover(handle, { onPresent: () => handle.update() })
  function setMode(next: string) {
    mode = next as Mode
    const modal = mode === "trap-focus" ? mode : mode === "true"
    popover.instance.setOptions({ id: popover.instance.id, modal })
    handle.update()
  }

  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <Choice label="Modal" items={modes} value={mode} onSelect={setMode} />
      </div>
      <button mix={popover.mix.trigger()}>Add Comment</button>
      {popover.content().present && (
        <div mix={popover.mix.content()}>
          <h2 mix={popover.mix.title()}>Add a comment</h2>
          <p mix={popover.mix.description()}>{notes[mode]}</p>
          <div mix={field.mix.root()}>
            <label mix={field.mix.label()}>Comment</label>
            <textarea
              mix={[
                field.mix.control(),
                textarea({ defaultValue: "Looks good to me." }),
              ]}
            />
          </div>
          <div data-slot="row">
            <button mix={popover.mix.close()}>Cancel</button>
            <button data-variant="solid" mix={popover.mix.close()}>
              Comment
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export { Example }
