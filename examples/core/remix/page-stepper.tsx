import { on, type Handle } from "@remix-run/component"
import { createPrimitiveFactory } from "@ui-sdk/remix/primitive"

import { definePrimitive, isRTL } from "@ui-sdk/core"

type PagerState = { page: number }

const pager = definePrimitive({
  name: "pager",
  state: () => ({ page: 1 }),
  api: (context) => {
    const go = (by: number) =>
      context.store.set({
        page: Math.min(5, Math.max(1, context.store.get().page + by)),
      })
    return {
      keydown(event: KeyboardEvent, el: HTMLElement) {
        const forward = isRTL(el) ? "ArrowLeft" : "ArrowRight"
        const back = isRTL(el) ? "ArrowRight" : "ArrowLeft"
        if (event.key === forward) {
          go(1)
        } else if (event.key === back) {
          go(-1)
        } else {
          return
        }
        event.preventDefault()
      },
    }
  },
  slots: (slot) => ({
    root: slot<object, PagerState>({
      state: (state) => ({ page: state.page }),
      attrs: (state) => ({
        role: "spinbutton",
        tabindex: "0",
        "aria-valuemin": "1",
        "aria-valuemax": "5",
        "aria-valuenow": String(state.page),
      }),
      on: { keydown: (event, { el, api }) => el && api.keydown(event, el) },
    }),
  }),
})

const createPager = createPrimitiveFactory(pager)

function Example(handle: Handle) {
  let rtl = false
  const stepper = createPager(handle, { onChange: () => handle.update() })
  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <label data-slot="label">
          <input
            type="checkbox"
            checked={rtl}
            mix={on("change", (event) => {
              rtl = event.currentTarget.checked
              handle.update()
            })}
          />
          Right to left
        </label>
      </div>
      <div dir={rtl ? "rtl" : "ltr"} aria-label="Page" mix={stepper.mix.root()}>
        <span data-slot="hint">Page {stepper.state.page} of 5</span>
        <span aria-hidden data-slot="pager-pages">
          {[1, 2, 3, 4, 5].map((number) => (
            <span
              key={number}
              data-slot="pager-page"
              data-active={number === stepper.state.page ? "" : undefined}
            >
              {number}
            </span>
          ))}
        </span>
      </div>
      <p data-slot="hint">
        Next page: {rtl ? "← Left arrow" : "→ Right arrow"}
      </p>
    </div>
  )
}

export { Example, pager }
