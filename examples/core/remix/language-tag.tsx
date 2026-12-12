import { type Handle } from "@remix-run/component"
import { createPrimitiveFactory } from "@ui-sdk/remix/primitive"
import { createField } from "@ui-sdk/remix/field"
import { definePrimitive, toLocale } from "@ui-sdk/core"

type LanguageTagState = { tag: string }

const languageTag = definePrimitive({
  name: "language-tag",
  state: (): LanguageTagState => ({ tag: "en_US" }),
  api: (context) => ({
    change: (tag: string) => context.store.set({ tag }),
  }),
  slots: (slot) => ({
    root: slot<object, { locale: string | undefined }>({
      state: (state) => ({ locale: toLocale(state.tag) }),
    }),
    input: slot({
      attrs: (state) => ({ value: state.tag, spellcheck: "false" }),
      on: {
        input: (event, { api }) =>
          api.change((event.target as HTMLInputElement).value),
      },
    }),
  }),
})

const date = new Date(Date.UTC(2026, 9, 21))

const createLanguageTag = createPrimitiveFactory(languageTag)

function Example(handle: Handle) {
  const field = createField(handle)
  const language = createLanguageTag(handle, {
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={language.mix.root()}>
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Language tag</label>
        <input mix={[field.mix.control(), language.mix.input()]} />
      </div>
      <p data-locale>
        {language.root.locale
          ? `Intl reads ${language.root.locale}`
          : "Not a language tag"}
      </p>
      <p data-date data-slot="hint">
        {new Intl.DateTimeFormat(language.root.locale, {
          dateStyle: "long",
          timeZone: "UTC",
        }).format(date)}
      </p>
    </div>
  )
}

export { Example }
