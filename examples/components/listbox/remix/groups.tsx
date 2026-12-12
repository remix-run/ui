import { Check } from "lucide"
import { createListbox } from "@ui-sdk/remix/listbox"
import { Fragment, type Handle } from "@remix-run/component"
import { Icon } from "../../../shared/remix/icon"

const produce = [
  {
    label: "Fruits",
    items: [
      { value: "apple", label: "Apple" },
      { value: "banana", label: "Banana" },
      { value: "orange", label: "Orange" },
    ],
  },
  {
    label: "Vegetables",
    items: [
      { value: "carrot", label: "Carrot" },
      { value: "broccoli", label: "Broccoli" },
      { value: "spinach", label: "Spinach" },
    ],
  },
]
function Example(handle: Handle) {
  const listbox = createListbox(handle, {
    multiple: true,
    defaultValue: ["banana"],
    onChange: () => handle.update(),
  })
  return () => (
    <div aria-label="Produce" mix={listbox.mix.root()}>
      {produce.map((group, index) => (
        <Fragment key={group.label}>
          {index > 0 && <div mix={listbox.mix.separator()} />}
          <div mix={listbox.mix.group({ id: group.label })}>
            <div
              mix={listbox.mix.groupLabel({
                id: group.label,
                group: group.label,
              })}
            >
              {group.label}
            </div>
            {group.items.map((item) => (
              <div
                key={item.value}
                mix={listbox.mix.item({
                  group: group.label,
                  value: item.value,
                })}
              >
                {item.label}
                {listbox.itemIndicator({
                  item: listbox.api.internal.keyOf(item.value),
                }).present ? (
                  <span
                    mix={listbox.mix.itemIndicator({
                      item: listbox.api.internal.keyOf(item.value),
                    })}
                  >
                    <Icon icon={Check} />
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        </Fragment>
      ))}
    </div>
  )
}

export { Example }
