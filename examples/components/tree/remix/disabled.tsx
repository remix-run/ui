import type { Handle } from "@remix-run/component"
import { createSwitch } from "@ui-sdk/remix/switch"
import {
  createTree,
  type TreeItemData,
  type TreeOptions,
} from "@ui-sdk/remix/tree"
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
  const options = {
    items,
    defaultExpanded: ["plans"],
    focusableWhenDisabled: true,
  } satisfies TreeOptions
  const tree = createTree(handle, {
    ...options,
    onChange: () => handle.update(),
  })
  const focus = createSwitch(handle, {
    defaultChecked: true,
    onCheckedChange(focusableWhenDisabled) {
      tree.instance.setOptions({
        ...options,
        id: tree.instance.id,
        focusableWhenDisabled,
      })
    },
  })

  function renderItems(items: TreeItemData[], parent: string | null = null) {
    return items.map(({ value, label, children, disabled }) => (
      <div
        key={value}
        mix={tree.mix.item(value, { parent, branch: !!children, disabled })}
      >
        <span mix={tree.mix.label({ value })}>
          {children && (
            <span mix={tree.mix.indicator({ value })}>
              <Icon icon={ChevronRight} />
            </span>
          )}

          <span>{label}</span>
        </span>
        {children && tree.group({ value }).present && (
          <div mix={tree.mix.group({ value })}>
            {renderItems(children, value)}
          </div>
        )}
      </div>
    ))
  }

  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <label data-slot="label">
          <button mix={focus.mix.root()}>
            <span mix={focus.mix.thumb()} />
          </button>
          Focusable when disabled
        </label>
      </div>
      <div aria-label="Plans" mix={tree.mix.root()}>
        {renderItems(items)}
      </div>
    </div>
  )
}

export { Example }
