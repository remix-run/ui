import type { Handle } from "remix/component"

import { createTree, type TreeItemData } from "@ui-sdk/remix/tree"
import { ChevronRight } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const items: TreeItemData[] = [
  {
    value: "planets",
    label: "Planets",
    children: [
      { value: "mercury", label: "Mercury" },
      { value: "venus", label: "Venus" },
      {
        value: "earth",
        label: "Earth",
        children: [{ value: "moon", label: "The Moon" }],
      },
      {
        value: "mars",
        label: "Mars",
        children: [
          { value: "phobos", label: "Phobos" },
          { value: "deimos", label: "Deimos" },
        ],
      },
    ],
  },
  {
    value: "dwarf-planets",
    label: "Dwarf planets",
    children: [
      { value: "ceres", label: "Ceres" },
      {
        value: "pluto",
        label: "Pluto",
        children: [{ value: "charon", label: "Charon" }],
      },
    ],
  },
]

function Example(handle: Handle) {
  const tree = createTree(handle, {
    items,
    hiddenUntilFound: true,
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
    <div aria-label="Solar system" mix={tree}>
      {renderItems(items)}
    </div>
  )
}

export { Example }
