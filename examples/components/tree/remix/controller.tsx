import { on, type Handle } from "remix/component"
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
  })

  function renderItems(items: TreeItemData[], parent: string | null = null) {
    return items.map(({ value, label, children }) => {
      const item = tree.item(value, { parent, branch: !!children })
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
      <div aria-label="Settings" mix={tree}>
        {renderItems(sections)}
      </div>
    </div>
  )
}

export { Example }
