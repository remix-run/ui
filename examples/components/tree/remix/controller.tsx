import { on, type Handle } from "@remix-run/component"
import {
  createTree,
  createTreeController,
  type TreeItemData,
} from "@ui-sdk/remix/tree"
import { ChevronRight } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const sections: TreeItemData[] = [
  {
    value: "account",
    label: "Account",
    children: [
      { value: "profile", label: "Profile" },
      {
        value: "security",
        label: "Security",
        children: [
          { value: "password", label: "Password" },
          { value: "two-factor", label: "Two-factor authentication" },
        ],
      },
    ],
  },
  {
    value: "workspace",
    label: "Workspace",
    children: [
      { value: "members", label: "Members" },
      { value: "billing", label: "Billing" },
    ],
  },
]

function Example(handle: Handle) {
  const settings = createTreeController()
  const tree = createTree(handle, {
    items: sections,
    controller: settings,
    onChange: () => handle.update(),
  })

  function renderItems(items: TreeItemData[], parent: string | null = null) {
    return items.map(({ value, label, children }) => (
      <div
        key={value}
        mix={tree.mix.item(value, { parent, branch: !!children })}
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
        <button
          type="button"
          mix={on("click", () => {
            settings.expandAll()
          })}
        >
          Expand All
        </button>
        <button
          type="button"
          mix={on("click", () => {
            settings.collapseAll()
          })}
        >
          Collapse All
        </button>
        <button
          type="button"
          mix={on("click", () => {
            settings.setValue("two-factor")
            settings.reveal("two-factor")
          })}
        >
          Find Two-Factor
        </button>
      </div>
      <div aria-label="Settings" mix={tree.mix.root()}>
        {renderItems(sections)}
      </div>
    </div>
  )
}

export { Example }
