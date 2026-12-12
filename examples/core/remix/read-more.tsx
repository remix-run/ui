import { type Handle } from "@remix-run/component"
import { createPrimitiveFactory } from "@ui-sdk/remix/primitive"

import { definePrimitive, openAttrs } from "@ui-sdk/core"

type ReadMoreState = { open: boolean }

const readMore = definePrimitive({
  name: "read-more",
  state: (): ReadMoreState => ({ open: false }),
  api: (context) => ({
    toggle: () => context.store.set({ open: !context.store.get().open }),
  }),
  slots: (slot) => ({
    root: slot({ attrs: (state) => openAttrs(state.open) }),
    trigger: slot<object, { open: boolean }>({
      state: (state) => ({ open: state.open }),
      attrs: (state, part) => ({
        type: "button",
        "aria-expanded": String(state.open),
        "aria-controls": `${part.id}-panel`,
        ...openAttrs(state.open),
      }),
      press: ({ api }) => api.toggle(),
    }),
    panel: slot({
      present: (state) => state.open,
      attrs: (_state, part) => ({ id: `${part.id}-panel` }),
    }),
  }),
})

const createReadMore = createPrimitiveFactory(readMore)

function Example(handle: Handle) {
  const summary = createReadMore(handle, { onChange: () => handle.update() })
  return () => (
    <div mix={summary.mix.root()}>
      <p>Core is the part of ui-sdk that makes an interface work.</p>
      <button mix={summary.mix.trigger()}>
        {summary.state.open ? "Show less" : "Read more"}
      </button>
      <div data-slot="read-more-body">
        {summary.panel.present && (
          <div mix={summary.mix.panel()}>
            It handles what happens on every key, press and drag, so your code
            stays focused on how the interface looks.
          </div>
        )}
      </div>
    </div>
  )
}

export { Example, readMore }
