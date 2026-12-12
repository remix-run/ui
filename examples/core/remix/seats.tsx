import { type Handle } from "@remix-run/component"
import { createPrimitiveFactory } from "@ui-sdk/remix/primitive"

import { definePrimitive, live, selects } from "@ui-sdk/core"

type SeatsState = { selected: string | null; hovered: string | null }

const seats = definePrimitive({
  name: "seats",
  state: (): SeatsState => ({ selected: null, hovered: null }),
  live: ["hovered"],
  api: (context) => ({
    choose: (seat: string) => context.store.set({ selected: seat }),
    hover: (seat: string | null) => context.store.set({ hovered: seat }),
  }),
  slots: (slot) => ({
    root: slot({ attrs: () => ({ role: "group" }) }),
    seat: slot<{ value: string }>({
      props: { value: "string" },
      selects: selects({ selected: ({ key }) => [key] }),
      attrs: (state, part) => ({
        type: "button",
        "aria-label": `Seat ${part.key}`,
        "aria-pressed": String(state.selected === part.key),
      }),
      live: live((state, part) => ({
        "data-hovered": state.hovered === part.key ? "" : undefined,
      })),
      press: ({ api, key }) => api.choose(key),
      on: {
        pointerenter: (_event, { api, key }) => api.hover(key),
        pointerleave: (_event, { api }) => api.hover(null),
      },
    }),
    label: slot<object, { seat: string | null }>({
      state: (state) => ({ seat: state.hovered ?? state.selected }),
    }),
  }),
})

const rows = ["A", "B", "C", "D"]

const createSeats = createPrimitiveFactory(seats)

function Example(handle: Handle) {
  const seatPicker = createSeats(handle, { onChange: () => handle.update() })
  return () => (
    <div aria-label="Seats" mix={seatPicker.mix.root()}>
      <div data-slot="seats-grid">
        {rows.flatMap((row) =>
          Array.from({ length: 8 }, (_, index) => `${row}${index + 1}`).map(
            (value) => <button key={value} mix={seatPicker.mix.seat(value)} />
          )
        )}
      </div>
      <p data-seat mix={seatPicker.mix.label()}>
        {seatPicker.label.seat
          ? `Seat ${seatPicker.label.seat}`
          : "Choose a seat"}
      </p>
    </div>
  )
}

export { Example, seats }
