import { createRoot, type Handle } from "remix/component"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { createField } from "@ui-sdk/remix/field"
import { fieldPopupFixture as f } from "tests/fixtures/field.ts"
import { presentationOption } from "tests/fixtures/presentation.ts"

function Fixture(handle: Handle) {
  const inPopup = new URLSearchParams(location.search).has("in-popup")
  const field = createField(handle)
  const combobox = createCombobox(handle, presentationOption())

  return () => {
    const comboboxContent = combobox.content()
    const comboboxHeader = combobox.header()
    const inHeader = !inPopup && comboboxHeader.present
    const renderInput = () => (
      <input class="input" mix={[field.control(), combobox.input()]} />
    )
    const popup = (
      <div class="popup list-popup" mix={comboboxContent}>
        {inHeader ? (
          <div mix={comboboxHeader}>{renderInput()}</div>
        ) : inPopup ? (
          <input aria-label={f.project.search} mix={combobox.input()} />
        ) : null}
        <div mix={combobox.list()}>
          {f.project.items.map((item) => (
            <div key={item.value} class="item" mix={combobox.item(item.value)}>
              {item.label}
            </div>
          ))}
        </div>
      </div>
    )

    const comboboxViewport = combobox.viewport()
    return (
      <div class="fixture">
        <button>Before</button>
        <div mix={field.root()}>
          <label mix={field.label()}>{f.project.label}</label>
          {inPopup ? (
            <button mix={[field.control(), combobox.trigger()]}>
              {f.project.items[0].label}
            </button>
          ) : (
            <>
              {!inHeader ? renderInput() : null}
              <button aria-label={f.project.trigger} mix={combobox.trigger()}>
                ▾
              </button>
            </>
          )}
          {comboboxContent.present ? (
            comboboxViewport.present ? (
              <div mix={comboboxViewport}>{popup}</div>
            ) : (
              popup
            )
          ) : null}
          <p mix={field.description()}>{f.project.description}</p>
        </div>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
