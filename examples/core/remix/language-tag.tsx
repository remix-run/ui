import { type Handle } from "remix/component"
import { bindPrimitive } from "@ui-sdk/remix/primitive"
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

const createLanguageTag = bindPrimitive(languageTag)

function Example(handle: Handle) {
  const field = createField(handle)
  const language = createLanguageTag(handle)
  return () => {
    const root = language.root()
    return (
      <div mix={root}>
        <div mix={field}>
          <label mix={field.label()}>Language tag</label>
          <input mix={[field.control(), language.input()]} />
        </div>
        <p data-locale>
          {root.state.locale
            ? `Intl reads ${root.state.locale}`
            : "Not a language tag"}
        </p>
        <p data-date data-slot="hint">
          {new Intl.DateTimeFormat(root.state.locale, {
            dateStyle: "long",
            timeZone: "UTC",
          }).format(date)}
        </p>
      </div>
    )
  }
}

export { Example }
