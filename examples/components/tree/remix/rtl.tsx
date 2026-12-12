import type { Handle } from "@remix-run/component"

import { createTree } from "@ui-sdk/remix/tree"
import { ChevronRight } from "lucide"
import { Icon } from "../../../shared/remix/icon"

type Node = { value: string; label: string; children?: Node[] }

const folders: Node[] = [
  {
    value: "documents",
    label: "المستندات",
    children: [
      { value: "reports", label: "التقارير" },
      { value: "invoices", label: "الفواتير" },
    ],
  },
  {
    value: "photos",
    label: "الصور",
    children: [
      { value: "trips", label: "الرحلات" },
      { value: "family", label: "العائلة" },
    ],
  },
  { value: "downloads", label: "التنزيلات" },
]

function Example(handle: Handle) {
  const tree = createTree(handle, {
    defaultExpanded: ["documents"],
    onChange: () => handle.update(),
  })

  function renderItems(items: Node[], parent: string | null = null) {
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
    <div dir="rtl" aria-label="الملفات" mix={tree.mix.root()}>
      {renderItems(folders)}
    </div>
  )
}

export { Example }
