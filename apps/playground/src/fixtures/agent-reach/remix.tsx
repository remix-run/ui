import { createRoot, on, type Handle } from "remix/component"
import { createButton } from "@ui-sdk/remix/button"
import { createDialog } from "@ui-sdk/remix/dialog"
import { createInput } from "@ui-sdk/remix/input"
import { createMeter } from "@ui-sdk/remix/meter"
import { createSlider } from "@ui-sdk/remix/slider"
import { agentReachFixture } from "tests/fixtures/agent-reach.ts"

const { shown, hidden, inert, contents, dialog } = agentReachFixture

function Controls(
  handle: Handle<{
    name: string
    onAction: (action: string) => void
  }>
) {
  const input = createInput(handle, {
    onValueChange: () => handle.props.onAction(`${handle.props.name} set`),
  })
  const button = createButton(handle)

  return () => {
    const { name, onAction } = handle.props
    return (
      <>
        <input aria-label={`${name} field`} mix={input.root()} />
        <button
          mix={[button.root(), on("click", () => onAction(`${name} pressed`))]}
        >
          {`${name} button`}
        </button>
      </>
    )
  }
}

function Fixture(handle: Handle) {
  let action = ""
  const setAction = (next: string) => {
    action = next
    handle.update()
  }

  const shownMeter = createMeter(handle, { value: 42 })
  const hiddenMeter = createMeter(handle, { value: 42 })
  const slider = createSlider(handle, {
    defaultValue: 20,
    onValueChange: () => setAction(`${contents.inert} set`),
  })
  const dlg = createDialog(handle)

  return () => {
    const dlgContent = dlg.content()
    return (
      <div class="fixture">
        <button>Before</button>
        <section>
          <Controls name={shown} onAction={setAction} />
        </section>
        {hidden.map(({ name, props }) =>
          name === "Details" ? (
            <details key={name}>
              <summary>More</summary>
              <Controls name={name} onAction={setAction} />
            </details>
          ) : (
            <section key={name} {...(props as Record<string, unknown>)}>
              <Controls name={name} onAction={setAction} />
            </section>
          )
        )}
        <section inert>
          <Controls name={inert} onAction={setAction} />
        </section>
        <div
          aria-label={contents.shown}
          style={{ display: "contents" }}
          mix={shownMeter.root()}
        >
          <span>42</span>
        </div>
        <div
          aria-label={contents.hidden}
          style={{ display: "contents" }}
          mix={hiddenMeter.root()}
        >
          <span hidden>42</span>
        </div>
        <div
          aria-label={contents.inert}
          style={{ display: "contents" }}
          mix={slider.root()}
        >
          <div inert>
            <div mix={slider.control()}>
              <div class="slider-track" mix={slider.track()}>
                <div class="slider-thumb" mix={slider.thumb({ index: 0 })} />
              </div>
            </div>
          </div>
        </div>
        <button mix={dlg.trigger()}>{dialog.trigger}</button>
        {dlgContent.present ? (
          <div class="dialog" mix={dlgContent}>
            <h2 class="title" mix={dlg.title()}>
              {dialog.title}
            </h2>
            <Controls name={dialog.name} onAction={setAction} />
            <button mix={dlg.close()}>Close</button>
          </div>
        ) : null}
        <button>After</button>
        <output role="status" aria-label="Last action">
          {action}
        </output>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
