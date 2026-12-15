import { createRoot, on, type Handle } from "remix/component"
import { createTextarea } from "@ui-sdk/remix/textarea"
import {
  createTriggerMenu,
  type TriggerMenuDataItem,
} from "@ui-sdk/remix/trigger-menu"
import {
  fixtureTriggers,
  selectAction,
  triggerMenuFixture as f,
  triggerMenuOptions,
} from "tests/fixtures/trigger-menu.ts"

function Composer(
  handle: Handle<{
    name: string
    onAction: (action: string) => void
    onOpen: (open: string) => void
  }>
) {
  const { input, textarea, empty, autoHighlight, controlled } =
    triggerMenuOptions()
  const triggers = fixtureTriggers()
  let text = ""
  const id = `composer-${handle.id}`

  const autoTextarea = textarea
    ? createTextarea(handle, { autoResize: true })
    : undefined

  const menu = createTriggerMenu(handle, {
    triggers,
    autoHighlight,
    onOpenChange: (open, details) =>
      handle.props.onOpen(`${open}:${details.reason}`),
    onSelect: (value, details) =>
      handle.props.onAction(selectAction(value, details.arguments)),
  })

  return () => {
    const menuEmpty = menu.empty()
    const { name } = handle.props
    const inputMix = autoTextarea
      ? [autoTextarea.root(), menu.input()]
      : menu.input()
    const controlledProps = controlled
      ? {
          value: text,
          mix: [
            ...(Array.isArray(inputMix) ? inputMix : [inputMix]),
            on<HTMLInputElement | HTMLTextAreaElement, "input">(
              "input",
              (event) => {
                text = event.currentTarget.value
                handle.update()
              }
            ),
          ],
        }
      : { mix: inputMix }

    const menuContent = menu.content()
    const menuHint = menu.hint({ text: true })
    return (
      <>
        <label class="label" for={id}>
          {name}
        </label>
        {input ? (
          <input id={id} name="message" class="input" {...controlledProps} />
        ) : (
          <textarea id={id} name="message" class="input" {...controlledProps} />
        )}
        {menuHint.present ? <span class="hint" mix={menuHint} /> : null}
        <div class="status" mix={menu.status({ text: true })} />
        {menuContent.present ? (
          <div class="popup list-popup" mix={menuContent}>
            {empty ? (
              <div class="empty" mix={menuEmpty}>
                {menuEmpty.state.empty ? f.empty : null}
              </div>
            ) : null}
            <div mix={menu.list()}>
              {(menuContent.state.items as TriggerMenuDataItem[]).map(
                (item) => (
                  <div
                    key={item.value}
                    class="item"
                    mix={menu.item({
                      value: item.value,
                      label: item.label,
                      disabled: item.disabled,
                    })}
                  >
                    {item.label}
                  </div>
                )
              )}
            </div>
          </div>
        ) : null}
      </>
    )
  }
}

function Fixture(handle: Handle) {
  const { twice } = triggerMenuOptions()
  let action = ""
  let open = ""
  let submitted = ""

  return () => (
    <div class="fixture">
      <button>Before</button>
      <form
        class="composer"
        aria-label={f.formLabel}
        mix={on("submit", (event) => {
          event.preventDefault()
          submitted = String(new FormData(event.currentTarget).get("message"))
          handle.update()
        })}
      >
        <Composer
          name={f.label}
          onAction={(next) => {
            action = next
            handle.update()
          }}
          onOpen={(next) => {
            open = next
            handle.update()
          }}
        />
        {twice ? (
          <Composer
            name="Second"
            onAction={(next) => {
              action = next
              handle.update()
            }}
            onOpen={(next) => {
              open = next
              handle.update()
            }}
          />
        ) : null}
        <button type="submit">{f.submit}</button>
      </form>
      <button>After</button>
      <output role="status" aria-label="Last action">
        {action}
      </output>
      <output role="status" aria-label="Open">
        {open}
      </output>
      <output role="status" aria-label="Submitted">
        {submitted}
      </output>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
