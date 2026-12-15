import { createRoot, type Handle } from "remix/component"
import { createAutocomplete } from "@ui-sdk/remix/autocomplete"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { createSelect } from "@ui-sdk/remix/select"
import { createTriggerMenu } from "@ui-sdk/remix/trigger-menu"
import { wrappedContentFixture as f } from "tests/fixtures/wrapped-content.ts"

function Fixture(handle: Handle) {
  const select = createSelect(handle, {
    items: f.items,
  })
  const combobox = createCombobox(handle, {
    items: f.items,
  })
  const autocomplete = createAutocomplete(handle, {
    items: f.items,
  })
  const triggerMenu = createTriggerMenu(handle, {
    triggers: [{ char: "@", items: f.items }],
  })

  return () => {
    const selectContent = select.content()
    const comboboxContent = combobox.content()
    const autocompleteContent = autocomplete.content()
    const triggerMenuContent = triggerMenu.content()
    const comboboxList = combobox.list()
    const comboItems = comboboxList.state.items as {
      value: string
      label: string
    }[]
    const autocompleteList = autocomplete.list()
    const autoItems = autocompleteList.state.items as {
      value: string
      label: string
    }[]
    const triggerMenuList = triggerMenu.list()
    const triggerItems = triggerMenuList.state.items as {
      value: string
      label: string
    }[]

    const selectValue = select.value()
    return (
      <div class="fixture">
        <button>Before</button>

        <label mix={select.label()}>{f.select}</label>
        <button mix={select.trigger()}>
          <span mix={selectValue}>{selectValue.state.label}</span>
        </button>
        <>
          {selectContent.present ? (
            <div class="popup" mix={selectContent}>
              {f.items.map((item) => (
                <div
                  key={item.value}
                  class="item"
                  mix={select.item(item.value)}
                >
                  {item.label}
                </div>
              ))}
            </div>
          ) : null}
        </>

        <label mix={combobox.label()}>{f.combobox}</label>
        <input mix={combobox.input()} />
        <div>
          {comboboxContent.present ? (
            <div class="popup" mix={comboboxContent}>
              <div mix={comboboxList}>
                {comboItems.map((item) => (
                  <div
                    key={item.value}
                    class="item"
                    mix={combobox.item(item.value, { label: item.label })}
                  >
                    {item.label}
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        <label mix={autocomplete.label()}>{f.autocomplete}</label>
        <input mix={autocomplete.input()} />
        <div>
          {autocompleteContent.present ? (
            <div class="popup" mix={autocompleteContent}>
              <div mix={autocompleteList}>
                {autoItems.map((item) => (
                  <div
                    key={item.value}
                    class="item"
                    mix={autocomplete.item(item.value, {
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

        <textarea aria-label={f.triggerMenu} mix={triggerMenu.input()} />
        <>
          {triggerMenuContent.present ? (
            <div class="popup" mix={triggerMenuContent}>
              <div mix={triggerMenuList}>
                {triggerItems.map((item) => (
                  <div
                    key={item.value}
                    class="item"
                    mix={triggerMenu.item(item.value, {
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
