import type { Handle } from "remix/component"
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
  const checkboxes = types.map(({ label, checked }) => ({
    label,
    checkbox: createCheckbox(handle, {
      defaultChecked: checked,
    }),
  }))
  const popover = createPopover(handle)
  return () => (
    <div data-slot="row">
      <input
        type="search"
        placeholder="Search files…"
        aria-label="Search files"
        mix={popover.anchor()}
      />
      <button aria-label="Search filters" mix={popover.trigger()}>
        <Icon icon={SlidersHorizontal} />
      </button>
      <div mix={popover.content({ align: "start", sideOffset: 8 })}>
        <h2 mix={popover.title()}>Filters</h2>
        <p mix={popover.description()}>Show only these kinds of files.</p>
        <div data-slot="stack">
          {checkboxes.map(({ label, checkbox }) => {
            return (
              <label key={label} data-slot="label">
                <button mix={checkbox}>
                  <span mix={checkbox.indicator()}>
                    <Icon icon={Check} />
                  </span>
                </button>
                {label}
              </label>
            )
          })}
        </div>
        <div data-slot="row">
          <button mix={popover.close()}>Cancel</button>
          <button data-variant="solid" mix={popover.close()}>
            Apply
          </button>
        </div>
      </div>
    </div>
  )
}

export { Example }
