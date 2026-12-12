import { on, ref, type Handle } from "@remix-run/component"
import {
  createTree,
  visibleTreeRows,
  type TreeItemData,
  type TreeOptions,
} from "@ui-sdk/remix/tree"
import { ChevronRight } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const items: TreeItemData[] = Array.from({ length: 100 }, (_, folder) => ({
  value: `folder-${folder + 1}`,
  label: `Folder ${folder + 1}`,
  children: Array.from({ length: 100 }, (_, file) => ({
    value: `folder-${folder + 1}/file-${file + 1}`,
    label: `File ${file + 1}.txt`,
  })),
}))

const row = 32
const height = 288

function Example(handle: Handle) {
  let scroller: HTMLDivElement | undefined
  let scrollTop = 0
  let expanded = ["folder-1"]
  let rows = visibleTreeRows(items, expanded)
  const scrollerRef = ref((element: HTMLDivElement) => {
    scroller = element
  })
  const options = () =>
    ({
      items,
      expanded,
      onExpandedChange(next) {
        expanded = next
        rows = visibleTreeRows(items, expanded)
        tree.instance.setOptions({ ...options(), id: tree.instance.id })
        handle.update()
      },
      onHighlight(_value, { index }) {
        if (!scroller) {
          return
        }
        const top = index * row
        if (top < scroller.scrollTop) {
          scroller.scrollTop = top
        } else if (
          top + row >
          scroller.scrollTop + scroller.clientHeight - 10
        ) {
          scroller.scrollTop = top + row - scroller.clientHeight + 10
        }
        scrollTop = scroller.scrollTop
        handle.update()
      },
    }) satisfies TreeOptions
  const tree = createTree(handle, {
    ...options(),
    onChange: () => handle.update(),
  })

  return () => {
    const start = Math.max(0, Math.floor(scrollTop / row) - 4)
    const end = Math.min(rows.length, Math.ceil((scrollTop + height) / row) + 4)
    return (
      <div
        data-slot="scroll"
        mix={[
          scrollerRef,
          on<HTMLDivElement, "scroll">("scroll", (event) => {
            scrollTop = event.currentTarget.scrollTop
            handle.update()
          }),
        ]}
      >
        <div
          aria-label="Archive"
          style={{ height: rows.length * row }}
          mix={tree.mix.root()}
        >
          {rows.slice(start, end).map(({ item, index }) => (
            <div
              key={item.value}
              style={{ top: index * row }}
              mix={tree.mix.item(item.value)}
            >
              <span mix={tree.mix.label({ value: item.value })}>
                {item.children && (
                  <span mix={tree.mix.indicator({ value: item.value })}>
                    <Icon icon={ChevronRight} />
                  </span>
                )}
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    )
  }
}

export { Example }
