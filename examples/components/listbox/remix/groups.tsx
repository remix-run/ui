import { Check } from "lucide"
import { createListbox } from "@ui-sdk/remix/listbox"
import { Fragment, type Handle } from "remix/component"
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
  })
  return () => (
    <div aria-label="Produce" mix={listbox}>
      {produce.map((group, index) => {
        const listGroup = listbox.group({ id: group.label })
        return (
          <Fragment key={group.label}>
            {index > 0 && <div mix={listbox.separator()} />}
            <div mix={listGroup}>
              <div mix={listGroup.label()}>{group.label}</div>
              {group.items.map((item) => {
                const option = listGroup.item({
                  value: item.value,
                })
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
          </Fragment>
        )
      })}
    </div>
  )
}

export { Example }
