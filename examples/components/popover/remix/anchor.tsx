import { ref, type Handle } from "@remix-run/component"
import { createPopover } from "@ui-sdk/remix/popover"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { Check, SlidersHorizontal } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const types = [
  { label: "Documents", checked: true },
  { label: "Images", checked: false },
  { label: "Shared with me", checked: true },
]

function Example(handle: Handle) {
  let anchor: HTMLInputElement | undefined
  const checkboxes = types.map(({ label, checked }) => ({
    label,
    checkbox: createCheckbox(handle, {
      defaultChecked: checked,
      onChange: () => handle.update(),
    }),
  }))
  const popover = createPopover(handle, { onPresent: () => handle.update() })
  return () => (
    <div data-slot="row">
      <input
        type="search"
        placeholder="Search files…"
        aria-label="Search files"
        mix={ref((node) => {
          anchor = node
        })}
      />
      <button aria-label="Search filters" mix={popover.mix.trigger()}>
        <Icon icon={SlidersHorizontal} />
      </button>
      {popover.content({ anchor, align: "start", sideOffset: 8 }).present && (
        <div
          mix={popover.mix.content({ anchor, align: "start", sideOffset: 8 })}
        >
          <h2 mix={popover.mix.title()}>Filters</h2>
          <p mix={popover.mix.description()}>Show only these kinds of files.</p>
          <div data-slot="stack">
            {checkboxes.map(({ label, checkbox }) => (
              <label key={label} data-slot="label">
                <button mix={checkbox.mix.root()}>
                  {checkbox.indicator.present && (
                    <span mix={checkbox.mix.indicator()}>
                      <Icon icon={Check} />
                    </span>
                  )}
                </button>
                {label}
              </label>
            ))}
          </div>
          <div data-slot="row">
            <button mix={popover.mix.close()}>Cancel</button>
            <button data-variant="solid" mix={popover.mix.close()}>
              Apply
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export { Example }
