import { createRoot, type Handle } from "@remix-run/component"
import { createAutocomplete } from "@ui-sdk/remix/autocomplete"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { createSelect } from "@ui-sdk/remix/select"
import { createTriggerMenu } from "@ui-sdk/remix/trigger-menu"
import { wrappedContentFixture as f } from "tests/fixtures/wrapped-content.ts"

function Fixture(handle: Handle) {
  const select = createSelect(handle, {
    items: f.items,
    onChange: () => handle.update(),
  })
  const combobox = createCombobox(handle, {
    items: f.items,
    onChange: () => handle.update(),
  })
  const autocomplete = createAutocomplete(handle, {
    items: f.items,
    onChange: () => handle.update(),
  })
  const triggerMenu = createTriggerMenu(handle, {
    triggers: [{ char: "@", items: f.items }],
    onChange: () => handle.update(),
  })

  return () => {
    const comboItems = combobox.list.items as { value: string; label: string }[]
    const autoItems = autocomplete.list.items as {
      value: string
      label: string
    }[]
    const triggerItems = triggerMenu.list.items as {
      value: string
      label: string
    }[]

    return (
      <div class="fixture">
        <button>Before</button>

        <label mix={select.mix.label()}>{f.select}</label>
        <button mix={select.mix.trigger()}>
          <span mix={select.mix.value()}>{select.value.label}</span>
        </button>
        <>
          {select.open ? (
            <div class="popup" mix={select.mix.content()}>
              {f.items.map((item) => (
                <div
                  key={item.value}
                  class="item"
                  mix={select.mix.item(item.value)}
                >
                  {item.label}
                </div>
              ))}
            </div>
          ) : null}
        </>

        <label mix={combobox.mix.label()}>{f.combobox}</label>
        <input mix={combobox.mix.input()} />
        <div>
          {combobox.open ? (
            <div class="popup" mix={combobox.mix.content()}>
              <div mix={combobox.mix.list()}>
                {comboItems.map((item) => (
                  <div
                    key={item.value}
                    class="item"
                    mix={combobox.mix.item(item.value, { label: item.label })}
                  >
                    {item.label}
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        <label mix={autocomplete.mix.label()}>{f.autocomplete}</label>
        <input mix={autocomplete.mix.input()} />
        <div>
          {autocomplete.open ? (
            <div class="popup" mix={autocomplete.mix.content()}>
              <div mix={autocomplete.mix.list()}>
                {autoItems.map((item) => (
                  <div
                    key={item.value}
                    class="item"
                    mix={autocomplete.mix.item(item.value, {
                      label: item.label,
                    })}
                  >
                    {item.label}
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        <textarea aria-label={f.triggerMenu} mix={triggerMenu.mix.input()} />
        <>
          {triggerMenu.open ? (
            <div class="popup" mix={triggerMenu.mix.content()}>
              <div mix={triggerMenu.mix.list()}>
                {triggerItems.map((item) => (
                  <div
                    key={item.value}
                    class="item"
                    mix={triggerMenu.mix.item(item.value, {
                      label: item.label,
                    })}
                  >
                    {item.label}
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
