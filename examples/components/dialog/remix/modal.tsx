import { type Handle } from "remix/component"
import { createDialog } from "@ui-sdk/remix/dialog"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const modes: { value: Mode; label: string }[] = [
  { value: "true", label: "Modal" },
  { value: "trap-focus", label: "Trap focus" },
  { value: "false", label: "Non-modal" },
]

type Mode = "true" | "trap-focus" | "false"

const notes = {
  true: "The rest of the page is inert and doesn't scroll.",
  "trap-focus":
    "Tab stays inside, and the page still scrolls and takes clicks.",
  false:
    "The page stays usable. Tab leaves the notes, and Escape closes them while focus is inside.",
}

function Example(handle: Handle) {
  let mode: Mode = "false"
  let closeOnOutsidePress: boolean | undefined
  const modesSelect = createSelect<Mode>(handle, {
    items: modes,
    defaultValue: mode,
    onValueChange(value) {
      if (value !== null) {
        mode = value
        closeOnOutsidePress = outside.state.checked === true
        handle.update()
      }
    },
  })
  const outside = createCheckbox(handle, {
    onCheckedChange(next) {
      closeOnOutsidePress = next === true
      handle.update()
    },
  })
  const dialog = createDialog(handle, {
    modal: false,
    closeOnOutsidePress,
  })

  return () => {
    dialog.setOptions({
      modal: mode === "trap-focus" ? mode : mode === "true",
      closeOnOutsidePress,
    })
    const value = modesSelect.value()
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <div mix={modesSelect.label()}>Modal</div>
          <button mix={modesSelect.trigger()}>
            <span mix={value}>{value.state.label}</span>
            <Icon icon={ChevronDown} />
          </button>
          <div mix={modesSelect.content()}>
            {modes.map((option) => {
              const item = modesSelect.item({ value: option.value })
              return (
                <div key={option.value} mix={item}>
                  {option.label}
                  <span mix={item.indicator()}>
                    <Icon icon={Check} />
                  </span>
                </div>
              )
            })}
          </div>
          <label data-slot="label">
            <button mix={outside}>
              <span mix={outside.indicator()}>
                <Icon icon={Check} />
              </span>
            </button>
            Close on outside press
          </label>
        </div>

        <button mix={dialog.trigger()}>Open Notes</button>
        {mode === "true" && <div mix={dialog.backdrop()} />}
        <div mix={dialog.content()}>
          <div data-slot="stack">
            <h2 mix={dialog.title()}>Notes</h2>
            <p mix={dialog.description()}>{notes[mode]}</p>
          </div>
          <textarea
            aria-label="Notes"
            defaultValue="Call the printer about the proofs."
          />
          <div data-slot="row">
            <button data-variant="solid" mix={dialog.close()}>
              Done
            </button>
          </div>
        </div>
      </div>
    )
  }
}

export { Example }
