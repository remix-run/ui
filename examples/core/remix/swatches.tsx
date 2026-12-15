import { type Handle } from "remix/component"
import { bindPrimitive } from "@ui-sdk/remix/primitive"

import { definePrimitive } from "@ui-sdk/core"

type SwatchesState = { color: string }

const swatches = definePrimitive({
  name: "swatches",
  state: (): SwatchesState => ({ color: "slate" }),
  api: (context) => ({
    choose: (color: string) => context.store.set({ color }),
  }),
  slots: (slot) => ({
    root: slot({ attrs: () => ({ role: "group" }) }),
    swatch: slot<{ value: string }>({
      props: { value: "string" },
      attrs: (state, part) => ({
        type: "button",
        "aria-label": part.props.value,
        "aria-pressed": String(state.color === part.key),
      }),
      press: ({ api, key }) => api.choose(key),
    }),
  }),
})

const colors = {
  slate: "#64748b",
  rose: "#f43f5e",
  amber: "#f59e0b",
  teal: "#14b8a6",
}

const createSwatches = bindPrimitive(swatches)

function Example(handle: Handle) {
  const colorsPicker = createSwatches(handle)
  return () => (
    <div aria-label="Color" mix={colorsPicker}>
      {Object.entries(colors).map(([color, background]) => (
        <button
          key={color}
          style={{ "--swatch-color": background }}
          mix={colorsPicker.swatch(color)}
        />
      ))}
    </div>
  )
}

export { Example }
