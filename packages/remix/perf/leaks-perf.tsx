import { createRoot, on, type Handle } from "@remix-run/component"
import { createMenu } from "../src/menu.ts"
import { exposeLayers } from "tests/fixtures/perf.ts"

exposeLayers()

function MenuBlock(handle: Handle) {
  const menu = createMenu(handle, { onPresent: () => handle.update() })
  const { trigger, content, item } = menu.mix

  return () => (
    <>
      <button mix={trigger()}>File</button>
      {menu.open ? (
        <div class="popup" mix={content()}>
          <div mix={item("new")}>New</div>
          <div mix={item("open")}>Open</div>
          <div mix={item("save")}>Save</div>
        </div>
      ) : null}
    </>
  )
}

function Fixture(handle: Handle) {
  let mounted = true

  return () => (
    <div class="fixture">
      <button
        id="toggle-mount"
        mix={on("click", () => {
          mounted = !mounted
          handle.update()
        })}
      >
        Toggle
      </button>
      {mounted ? <MenuBlock /> : null}
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
