import { on, type Handle } from "@remix-run/component"
import { createPrimitiveFactory } from "@ui-sdk/remix/primitive"

import { definePrimitive, pageLocale, userLocale } from "@ui-sdk/core"

const priceList = definePrimitive({
  name: "price-list",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({
    root: slot({}),
    language: slot({
      bind: (el) => {
        el.textContent = `Page: ${pageLocale(el)}, you: ${userLocale()}`
      },
    }),
    price: slot<{ amount: number }>({
      props: { amount: "number" },
      bind: (el, part) => {
        const format = new Intl.NumberFormat(pageLocale(el), {
          style: "currency",
          currency: "EUR",
        })
        el.textContent = format.format(part.props.amount)
      },
    }),
    names: slot<{ names: string[] }>({
      props: { names: "list" },
      bind: (el, part) => {
        const locale = pageLocale(el)
        const sorted = [...part.props.names].sort(
          new Intl.Collator(locale).compare
        )
        el.textContent = new Intl.ListFormat(locale).format(sorted)
      },
    }),
  }),
})

const languages = {
  "en-US": "English",
  "de-DE": "Deutsch",
  "sv-SE": "Svenska",
  "ar-EG": "العربية",
}

const createPriceList = createPrimitiveFactory(priceList)

function Example(handle: Handle) {
  let lang = "en-US"
  const prices = createPriceList(handle, { onChange: () => handle.update() })
  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <select
          aria-label="Language"
          value={lang}
          mix={on("change", (event) => {
            lang = event.currentTarget.value
            handle.update()
          })}
        >
          {Object.entries(languages).map(([tag, name]) => (
            <option key={tag} value={tag}>
              {name}
            </option>
          ))}
        </select>
      </div>
      <div key={lang} lang={lang} mix={prices.mix.root()}>
        <p data-price mix={prices.mix.price({ amount: 1234.5 })} />
        <p
          data-names
          mix={prices.mix.names({ names: ["Örjan", "Zoë", "Åsa", "Anna"] })}
        />
        <p data-language mix={prices.mix.language()} />
      </div>
    </div>
  )
}

export { Example }
