import { createRoot, type Handle } from "@remix-run/component"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { createField } from "@ui-sdk/remix/field"
import { fieldPopupFixture as f } from "tests/fixtures/field.ts"
import { presentationOption } from "tests/fixtures/presentation.ts"

function Fixture(handle: Handle) {
  const inPopup = new URLSearchParams(location.search).has("in-popup")
  const field = createField(handle, { onChange: () => handle.update() })
  const combobox = createCombobox(handle, {
    ...presentationOption(),
    onChange: () => handle.update(),
  })

  return () => {
    const inHeader = !inPopup && combobox.header.present
    const renderInput = () => (
      <input class="input" mix={[field.mix.control(), combobox.mix.input()]} />
    )
    const popup = (
      <div class="popup list-popup" mix={combobox.mix.content()}>
        {inHeader ? (
          <div mix={combobox.mix.header()}>{renderInput()}</div>
        ) : inPopup ? (
          <input aria-label={f.project.search} mix={combobox.mix.input()} />
        ) : null}
        <div mix={combobox.mix.list()}>
          {f.project.items.map((item) => (
            <div
              key={item.value}
              class="item"
              mix={combobox.mix.item(item.value)}
            >
              {item.label}
            </div>
          ))}
        </div>
      </div>
    )

    return (
      <div class="fixture">
        <button>Before</button>
        <div mix={field.mix.root()}>
          <label mix={field.mix.label()}>{f.project.label}</label>
          {inPopup ? (
            <button mix={[field.mix.control(), combobox.mix.trigger()]}>
              {f.project.items[0].label}
            </button>
          ) : (
            <>
              {!inHeader ? renderInput() : null}
              <button
                aria-label={f.project.trigger}
                mix={combobox.mix.trigger()}
              >
                ▾
              </button>
            </>
          )}
          {combobox.open ? (
            combobox.viewport.present ? (
              <div mix={combobox.mix.viewport()}>{popup}</div>
            ) : (
              popup
            )
          ) : null}
          <p mix={field.mix.description()}>{f.project.description}</p>
        </div>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
