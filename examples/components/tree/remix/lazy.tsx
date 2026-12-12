import type { Handle } from "@remix-run/component"
import { createTree } from "@ui-sdk/remix/tree"
import { ChevronRight, LoaderCircle, RotateCw } from "lucide"
import { Icon } from "../../../shared/remix/icon"

type Node = { value: string; label: string; branch?: boolean }

const top: Node[] = [
  { value: "users", label: "users", branch: true },
  { value: "orders", label: "orders", branch: true },
  { value: "archive", label: "archive", branch: true },
]

let archiveAsked = false
async function fetchChildren(value: string, signal: AbortSignal) {
  await new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, 800)
    signal.addEventListener(
      "abort",
      () => (clearTimeout(timer), reject(signal.reason))
    )
  })
  if (value === "archive" && !archiveAsked) {
    archiveAsked = true
    throw new Error("Network error")
  }
  return Array.from({ length: 3 }, (_, index) => ({
    value: `${value}/${index + 1}`,
    label: `${value.slice(0, -1)}_${index + 1}.json`,
  }))
}

function Example(handle: Handle) {
  const loaded: Record<string, Node[]> = {}
  const tree = createTree(handle, {
    async loadChildren(value, { signal }) {
      loaded[value] = await fetchChildren(value, signal)
      handle.update()
    },
    announcement: ({ type, label }) =>
      ({
        expanded: "Expanded",
        collapsed: "Collapsed",
        loading: `Loading ${label}`,
        "load-failed": `${label} didn't load. Try again.`,
      })[type],
    onChange: () => handle.update(),
  })

  function renderItems(items: Node[], parent: string | null = null) {
    return items.map(({ value, label, branch }) => {
      const indicator = tree.indicator({ value })
      return (
        <div key={value} mix={tree.mix.item(value, { parent, branch })}>
          <span mix={tree.mix.label({ value })}>
            {branch && (
              <span mix={tree.mix.indicator({ value })}>
                <Icon
                  icon={
                    indicator.loading
                      ? LoaderCircle
                      : indicator.failed
                        ? RotateCw
                        : ChevronRight
                  }
                />
              </span>
            )}
            {label}
          </span>
          {loaded[value] && tree.group({ value }).present && (
            <div mix={tree.mix.group({ value })}>
              {renderItems(loaded[value], value)}
            </div>
          )}
        </div>
      )
    })
  }

  return () => (
    <div aria-label="Database" mix={tree.mix.root()}>
      {renderItems(top)}
    </div>
  )
}

export { Example }
