import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect, type ListData } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const sizeGroups = [
  { type: "group", label: "Common", items: ["Small", "Medium", "Large"] },
  { type: "group", label: "Extended", items: ["Extra small", "Extra large"] },
] satisfies ListData

function Example(handle: Handle) {
  const field = createField(handle)
  const select = createSelect(handle, {
    items: sizeGroups,
    name: "size",
    defaultValue: "Medium",
  })

  return () => {
    const value = select.value()
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Size</label>
          <button mix={select.trigger()}>
            <span mix={value}>{value.state.label}</span>
            <Icon icon={ChevronDown} />
          </button>
          <div mix={select.content()}>
            {sizeGroups.map((group) => {
              const listGroup = select.group({ id: group.label })
              return (
                <div key={group.label} mix={listGroup}>
                  <div mix={listGroup.label()}>{group.label}</div>
                  {group.items.map((size) => {
                    const option = listGroup.item({
                      value: size,
                      label: size,
                    })
                    return (
                      <div key={size} mix={option}>
                        {size}
                        <span mix={option.indicator()}>
                          <Icon icon={Check} />
                        </span>
                      </div>
                    )
                  })}
                </div>
              )
            })}
          </div>
        </field.Context>
      </div>
    )
  }
}

export { Example }
