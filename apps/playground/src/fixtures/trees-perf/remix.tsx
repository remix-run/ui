import { createRoot, type Handle } from "remix/component"
import { createTree } from "@ui-sdk/remix/tree"
import { perfSize, mountWhenAsked } from "tests/fixtures/perf.ts"

const folders = Array.from({ length: perfSize(200) }, (_, i) => i + 1)

function Folder(
  handle: Handle<{
    n: number
    tree: Pick<ReturnType<typeof createTree>, "item" | "label" | "group">
  }>
) {
  const { n, tree } = handle.props
  const value = `folder-${n}`
  const item = tree.item(value, { branch: true })
  item.subscribe(handle)

  return () => (
    <div class="tree-item" mix={item}>
      <div class="tree-label" mix={tree.label({ value })}>
        Folder {n}
      </div>
      {item.state.expanded && (
        <div class="tree-group" mix={tree.group({ value })}>
          {["a", "b"].map((letter) => {
            const child = `${value}/${letter}`
            return (
              <div
                key={child}
                class="tree-item"
                mix={tree.item(child, { parent: value })}
              >
                <div class="tree-label" mix={tree.label({ value: child })}>
                  File {n}
                  {letter}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

function Fixture(handle: Handle) {
  const tree = createTree({ id: handle.id, signal: handle.signal })
  return () => (
    <div
      class="fixture"
      style={{ flexDirection: "column", alignItems: "start" }}
    >
      <button>Before</button>
      <div class="tree" aria-label="Folders" mix={tree.root()}>
        {folders.map((n) => (
          <Folder key={n} n={n} tree={tree} />
        ))}
      </div>
      <button>After</button>
    </div>
  )
}

function mount(root: HTMLElement) {
  mountWhenAsked(root, (target) => createRoot(target).render(<Fixture />))
}

export { mount }
