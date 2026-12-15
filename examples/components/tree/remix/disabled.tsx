import type { Handle } from "remix/component"
import { createSwitch } from "@ui-sdk/remix/switch"
import { createTree, type TreeItemData } from "@ui-sdk/remix/tree"
import { ChevronRight } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const items: TreeItemData[] = [
  {
    value: "plans",
    label: "Plans",
    children: [
      { value: "free", label: "Free" },
      { value: "pro", label: "Pro" },
      { value: "enterprise", label: "Enterprise", disabled: true },
    ],
  },
  {
    value: "legacy",
    label: "Legacy plans",
    disabled: true,
    children: [{ value: "starter", label: "Starter" }],
  },
  { value: "custom", label: "Custom" },
]

function Example(handle: Handle) {
  let focusableWhenDisabled = true
  const tree = createTree(handle, {
    items,
    defaultExpanded: ["plans"],
    focusableWhenDisabled,
  })
  const focus = createSwitch(handle, {
    defaultChecked: true,
    onCheckedChange(next) {
      focusableWhenDisabled = next
      handle.update()
    },
  })

  function renderItems(items: TreeItemData[], parent: string | null = null) {
    return items.map(({ value, label, children, disabled }) => {
      const item = tree.item(value, { parent, branch: !!children, disabled })
      return (
        <div key={value} mix={item}>
          <span mix={item.label()}>
            {children && (
              <span mix={item.indicator()}>
                <Icon icon={ChevronRight} />
              </span>
            )}

            <span>{label}</span>
          </span>
          {children && (
            <div mix={item.group()}>{renderItems(children, value)}</div>
          )}
        </div>
      )
    })
  }

  return () => {
    tree.setOptions({ focusableWhenDisabled })
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <label data-slot="label">
            <button mix={focus}>
              <span mix={focus.thumb()} />
            </button>
            Focusable when disabled
          </label>
        </div>
        <div aria-label="Plans" mix={tree}>
          {renderItems(items)}
        </div>
      </div>
    )
  }
}

export { Example }
