import type { Handle } from "@remix-run/component"
import { createPrimitiveFactory } from "@ui-sdk/remix/primitive"

import {
  createTypeahead,
  definePrimitive,
  elements,
  idPart,
  isTypeaheadKey,
} from "@ui-sdk/core"

type FruitPickerState = { fruit: string }

const fruitPicker = definePrimitive({
  name: "fruit-picker",
  state: (): FruitPickerState => ({ fruit: "Apple" }),
  api: (context) => {
    const typeahead = createTypeahead()
    return {
      keydown(event: KeyboardEvent) {
        const fruits = elements(context, "option").map((option) => option.key)
        const current = fruits.indexOf(context.store.get().fruit)
        let next = -1
        if (event.key === "ArrowDown") {
          next = Math.min(current + 1, fruits.length - 1)
        } else if (event.key === "ArrowUp") {
          next = Math.max(current - 1, 0)
        } else if (isTypeaheadKey(event)) {
          next = typeahead(event.key, fruits, current)
        }
        if (next === -1) {
          return
        }
        event.preventDefault()
        context.store.set({ fruit: fruits[next] })
      },
    }
  },
  slots: (slot) => ({
    root: slot<object>({
      attrs: (state, part) => ({
        role: "listbox",
        tabindex: "0",
        "aria-activedescendant": `${part.id}-${idPart(state.fruit)}`,
      }),
      on: { keydown: (event, { api }) => api.keydown(event) },
    }),
    option: slot<{ value: string }>({
      props: { value: "string" },
      attrs: (state, part) => ({
        role: "option",
        id: `${part.id}-${idPart(part.key)}`,
        "aria-selected": String(state.fruit === part.key),
      }),
    }),
  }),
})

const fruits = ["Apple", "Banana", "Cherry", "Peach", "Pear", "Plum", "Quince"]

const createFruitPicker = createPrimitiveFactory(fruitPicker)

function Example(handle: Handle) {
  const picker = createFruitPicker(handle, {
    onChange: () => handle.update(),
  })
  return () => (
    <div aria-label="Fruit" mix={picker.mix.root()}>
      {fruits.map((fruit) => (
        <div key={fruit} mix={picker.mix.option(fruit)}>
          {fruit}
        </div>
      ))}
    </div>
  )
}

export { Example }
