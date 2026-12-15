import { createListbox } from "@ui-sdk/remix/listbox"
import { type Handle } from "remix/component"

const sizes = [
  { value: "xs", label: "XS" },
  { value: "s", label: "S" },
  { value: "m", label: "M" },
  { value: "l", label: "L" },
  { value: "xl", label: "XL", disabled: true },
]
function Example(handle: Handle) {
  const listbox = createListbox(handle, {
    orientation: "horizontal",
    loop: false,
    defaultValue: "m",
  })
  return () => (
    <div aria-label="Size" mix={listbox}>
      {sizes.map((size) => (
        <div
          key={size.value}
          mix={listbox.item({ value: size.value, disabled: size.disabled })}
        >
          {size.label}
        </div>
      ))}
    </div>
  )
}

export { Example }
