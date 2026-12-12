import type { Handle } from "@remix-run/component"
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
    onChange: () => handle.update(),
  })

  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Size</label>
      <button mix={[field.mix.control(), select.mix.trigger()]}>
        <span mix={select.mix.value()}>{select.value.label}</span>
        <Icon icon={ChevronDown} />
      </button>
      {select.content.present && (
        <div mix={select.mix.content()}>
          {sizeGroups.map((group) => (
            <div key={group.label} mix={select.mix.group({ id: group.label })}>
              <div
                mix={select.mix.groupLabel({
                  id: group.label,
                  group: group.label,
                })}
              >
                {group.label}
              </div>
              {group.items.map((size) => (
                <div
                  key={size}
                  mix={select.mix.item({
                    value: size,
                    label: size,
                    group: group.label,
                  })}
                >
                  {size}
                  {select.itemIndicator({
                    id: size,
                    item: size,
                  }).present && (
                    <span
                      mix={select.mix.itemIndicator({
                        id: size,
                        item: size,
                      })}
                    >
                      <Icon icon={Check} />
                    </span>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export { Example }
