import { type Handle } from "@remix-run/component"
import { createPrimitiveFactory } from "@ui-sdk/remix/primitive"
import { createField } from "@ui-sdk/remix/field"
import { definePrimitive, elements } from "@ui-sdk/core"

type CheckoutState = { missing: string | null }

const checkout = definePrimitive({
  name: "checkout",
  state: (): CheckoutState => ({ missing: null }),
  api: (context) => ({
    next() {
      const fields = elements<{ value: string }>(context, "field")
      const empty = fields.find(
        (field) => (field.el as HTMLInputElement).value === ""
      )
      empty?.el.focus()
      context.store.set({ missing: empty ? empty.props.value : null })
    },
  }),
  slots: (slot) => ({
    field: slot<{ value: string }>({
      props: { value: "string" },
      attrs: (_state, part) => ({ name: part.props.value }),
    }),
    next: slot<object, CheckoutState>({
      state: (state) => ({ missing: state.missing }),
      attrs: () => ({ type: "button" }),
      press: ({ api }) => api.next(),
    }),
  }),
})

const fields = [
  { value: "name", label: "Name", defaultValue: "Hollis Grant" },
  { value: "email", label: "Email" },
  { value: "address", label: "Address" },
]

const createCheckout = createPrimitiveFactory(checkout)

function Example(handle: Handle) {
  const controls = fields.map(() => createField(handle))
  const form = createCheckout(handle, { onChange: () => handle.update() })
  return () => (
    <div data-slot="stack">
      {fields.map(({ value, label, defaultValue }, index) => (
        <div key={value} mix={controls[index].mix.root()}>
          <label mix={controls[index].mix.label()}>{label}</label>
          <input
            defaultValue={defaultValue}
            mix={[controls[index].mix.control(), form.mix.field(value)]}
          />
        </div>
      ))}
      <button data-variant="solid" mix={form.mix.next()}>
        {form.state.missing
          ? `Fill In ${form.state.missing[0].toUpperCase()}${form.state.missing.slice(1)}`
          : "Find Empty Field"}
      </button>
    </div>
  )
}

export { Example }
