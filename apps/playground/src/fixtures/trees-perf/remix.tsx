import { createRoot, type Handle } from "@remix-run/component"
import { usePart } from "@ui-sdk/remix/primitive"
import { createTree } from "@ui-sdk/remix/tree"
import { perfSize, mountWhenAsked } from "tests/fixtures/perf.ts"

const folders = Array.from({ length: perfSize(200) }, (_, i) => i + 1)

function Folder(
  handle: Handle<{ n: number; tree: ReturnType<typeof createTree> }>
) {
  const { n, tree } = handle.props
  const value = `folder-${n}`
  const item = usePart(
    handle,
    tree,
    "item",
    { value, branch: true },
    (state) => state.expanded
  )
  return () => (
    <div class="tree-item" mix={item.mix}>
      <div class="tree-label" mix={tree.mix.label({ value })}>
        Folder {n}
      </div>
      {item.value && (
        <div class="tree-group" mix={tree.mix.group({ value })}>
          {["a", "b"].map((letter) => {
            const child = `${value}/${letter}`
            return (
              <div
                key={child}
                class="tree-item"
                mix={tree.mix.item(child, { parent: value })}
              >
                <div class="tree-label" mix={tree.mix.label({ value: child })}>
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
  const tree = createTree(handle)
  return () => (
    <div
      class="fixture"
      style={{ flexDirection: "column", alignItems: "start" }}
    >
      <button>Before</button>
      <div class="tree" aria-label="Folders" mix={tree.mix.root()}>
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
