import { createRoot, on, type Handle } from "remix/component"
import {
  createResizable,
  createResizableController,
  type ResizableLayoutChangeReason,
} from "@ui-sdk/remix/resizable"
import {
  formatLayout,
  resizableFixture as f,
  resizableOptions,
} from "tests/fixtures/resizable.ts"

const { sidebar, main, preview } = f.editor.panels
const { code, terminal } = f.main.panels

function Fixture(handle: Handle) {
  const options = resizableOptions()
  const controller = createResizableController()
  let action = ""
  let committed: string[] = []
  let layout: number[] = [25, 50, 25]

  const report =
    (group: string) =>
    (
      next: number[],
      details: { reason: ResizableLayoutChangeReason; cancel: () => void }
    ) => {
      if (group === f.editor.id && options.cancel) {
        return details.cancel()
      }
      action = formatLayout(group, next, details.reason)
      if (group === f.editor.id && options.controlled && !options.ignore) {
        layout = next
      }
      handle.update()
    }

  const commit =
    (group: string) =>
    (next: number[], details: { reason: ResizableLayoutChangeReason }) => {
      committed = [...committed, formatLayout(group, next, details.reason)]
      handle.update()
    }

  const editor = createResizable(handle, {
    orientation: options.orientation,
    disabled: options.disabled,
    step: options.step,
    largeStep: options.largeStep,
    autoSaveId: options.autoSaveId,
    defaultLayout: options.defaultLayout,
    controller,
    ...(options.controlled && { layout }),
    onLayoutChange: report(f.editor.id),
    onLayoutCommit: commit(f.editor.id),
  })

  const nested = createResizable(handle, {
    orientation: "vertical",
    onLayoutChange: report(f.main.id),
    onLayoutCommit: commit(f.main.id),
  })

  return () => {
    if (options.controlled) {
      editor.setOptions({ layout })
    }
    return (
      <div class="fixture">
        <button>Before</button>
        <div class="resizable" mix={editor.root()}>
          <div
            class="resizable-panel"
            role="group"
            aria-label={sidebar.label}
            mix={editor.panel({
              id: sidebar.id,
              defaultSize: sidebar.defaultSize,
              minSize: sidebar.minSize,
              maxSize: sidebar.maxSize,
              collapsible: sidebar.collapsible,
            })}
          >
            <button>Sidebar action</button>
          </div>
          <div
            class="resizable-handle"
            aria-label={f.editor.handles[0]}
            mix={editor.handle({ disabled: options.locked })}
          />
          <div
            class="resizable-panel"
            role="group"
            aria-label={main.label}
            mix={editor.panel({
              id: main.id,
              minSize: main.minSize,
            })}
          >
            <div class="resizable-nested" mix={nested.root()}>
              <div
                class="resizable-panel"
                role="group"
                aria-label={code.label}
                mix={nested.panel({
                  id: code.id,
                  defaultSize: code.defaultSize,
                  minSize: code.minSize,
                })}
              />
              <div
                class="resizable-handle"
                aria-label={f.main.handle}
                mix={nested.handle()}
              />
              <div
                class="resizable-panel"
                role="group"
                aria-label={terminal.label}
                mix={nested.panel({
                  id: terminal.id,
                  minSize: terminal.minSize,
                  collapsible: terminal.collapsible,
                })}
              />
            </div>
          </div>
          <div
            class="resizable-handle"
            aria-label={f.editor.handles[1]}
            mix={editor.handle()}
          />
          <div
            class="resizable-panel"
            role="group"
            aria-label={preview.label}
            mix={editor.panel({
              id: preview.id,
              defaultSize: preview.defaultSize,
              minSize: preview.minSize,
            })}
          />
        </div>
        <div class="row">
          <button
            mix={on("click", () => {
              controller.collapse(sidebar.id)
            })}
          >
            {f.buttons.collapse}
          </button>
          <button
            mix={on("click", () => {
              controller.expand(sidebar.id)
            })}
          >
            {f.buttons.expand}
          </button>
          <button
            mix={on("click", () => {
              controller.resize(preview.id, f.previewSize)
            })}
          >
            {f.buttons.resize}
          </button>
        </div>
        <button>After</button>
        <output role="status" aria-label="Last action">
          {action}
        </output>
        <output role="status" aria-label="Committed">
          {committed.join(" ")}
        </output>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
