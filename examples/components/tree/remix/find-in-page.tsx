import type { Handle } from "@remix-run/component"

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
        {children && (
          <div mix={tree.mix.group({ value })}>
            {renderItems(children, value)}
          </div>
        )}
      </div>
    ))
  }

  return () => (
    <div aria-label="Solar system" mix={tree.mix.root()}>
      {renderItems(items)}
    </div>
  )
}

export { Example }
