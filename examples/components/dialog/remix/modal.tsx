import { type Handle } from "@remix-run/component"
import { createDialog } from "@ui-sdk/remix/dialog"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const modes = [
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
  const modesSelect = createSelect(handle, {
    items: modes,
    defaultValue: "false",
    onValueChange(value) {
      if (value) {
        updateDialog(value as Mode, outside.state.checked === true)
      }
    },
    onChange: () => handle.update(),
  })
  const outside = createCheckbox(handle, {
    onCheckedChange(next) {
      updateDialog(modesSelect.state.value as Mode, next === true)
    },
    onChange: () => handle.update(),
  })
  const dialog = createDialog(handle, {
    modal: false,
    onChange: () => handle.update(),
  })

  function updateDialog(mode: Mode, closeOnOutsidePress: boolean) {
    const modal = mode === "trap-focus" ? mode : mode === "true"
    dialog.instance.setOptions({
      id: dialog.instance.id,
      modal,
      closeOnOutsidePress,
    })
  }

  return () => {
    const mode = modesSelect.state.value as Mode
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <div mix={modesSelect.mix.label()}>Modal</div>
          <button mix={modesSelect.mix.trigger()}>
            <span mix={modesSelect.mix.value()}>{modesSelect.value.label}</span>
            <Icon icon={ChevronDown} />
          </button>
          {modesSelect.content.present && (
            <div mix={modesSelect.mix.content()}>
              {modes.map((option) => {
                const indicator = {
                  item: modesSelect.api.internal.keyOf(option.value),
                }
                return (
                  <div
                    key={option.value}
                    mix={modesSelect.mix.item({ value: option.value })}
                  >
                    {option.label}
                    {modesSelect.itemIndicator(indicator).present && (
                      <span mix={modesSelect.mix.itemIndicator(indicator)}>
                        <Icon icon={Check} />
                      </span>
                    )}
                  </div>
                )
              })}
            </div>
          )}
          <label data-slot="label">
            <button mix={outside.mix.root()}>
              {outside.indicator.present && (
                <span mix={outside.mix.indicator()}>
                  <Icon icon={Check} />
                </span>
              )}
            </button>
            Close on outside press
          </label>
        </div>

        <button mix={dialog.mix.trigger()}>Open Notes</button>
        {mode === "true" && dialog.backdrop.present && (
          <div mix={dialog.mix.backdrop()} />
        )}
        {dialog.content.present && (
          <div mix={dialog.mix.content()}>
            <div data-slot="stack">
              <h2 mix={dialog.mix.title()}>Notes</h2>
              <p mix={dialog.mix.description()}>{notes[mode]}</p>
            </div>
            <textarea
              aria-label="Notes"
              defaultValue="Call the printer about the proofs."
            />
            <div data-slot="row">
              <button data-variant="solid" mix={dialog.mix.close()}>
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    )
  }
}

export { Example }
