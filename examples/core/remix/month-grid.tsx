import { on, type Handle } from "@remix-run/component"
import { createPrimitiveFactory } from "@ui-sdk/remix/primitive"

import { createRovingFocus, definePrimitive, selects } from "@ui-sdk/core"
import {
  addDays,
  addMonths,
  firstDayOfWeek,
  formatDate,
  isSameMonth,
  monthGrid,
  startOfMonth,
  weekdayNames,
  type ISODate,
} from "@ui-sdk/core/date"

type MonthOptions = {
  defaultValue: ISODate
  locale: string
}

type MonthState = {
  value: ISODate
  month: ISODate
  focused: string | null
  locale: string
}

type MonthRootState = {
  title: string
  weekdays: string[]
  weeks: ISODate[][]
}

const steps: Record<string, number> = {
  ArrowUp: -7,
  ArrowDown: 7,
  ArrowLeft: -1,
  ArrowRight: 1,
}

const month = definePrimitive({
  name: "month",
  options: { defaultValue: "string", locale: "string" },
  state: (options: MonthOptions): MonthState => ({
    value: options.defaultValue,
    month: startOfMonth(options.defaultValue),
    focused: null,
    locale: options.locale,
  }),
  sync: (options) => ({ locale: options.locale }),
  api: (context) => {
    const { store } = context
    const roving = createRovingFocus<MonthState, { value: string }>(context, {
      slot: "day",
      key: "focused",
      remember: false,
      preferred: (day) => day.key === store.get().value,
      claims: (state, day) => day.key === state.value,
      move: (event, { from, rtl }) => {
        const by = steps[event.key]
        return by === undefined
          ? undefined
          : addDays(from.key, rtl && Math.abs(by) === 1 ? -by : by)
      },
    })
    let view: (MonthRootState & { month: ISODate; locale: string }) | undefined
    const viewOf = (state: MonthState) => {
      if (view?.month !== state.month || view.locale !== state.locale) {
        const weekStartsOn = firstDayOfWeek(state.locale)
        view = {
          month: state.month,
          locale: state.locale,
          title: formatDate(state.month, state.locale, {
            month: "long",
            year: "numeric",
          }),
          weekdays: weekdayNames(state.locale, "short", weekStartsOn),
          weeks: monthGrid(state.month, { weekStartsOn }),
        }
      }
      return view
    }
    return {
      roving,
      viewOf,
      select: (date: ISODate) => store.set({ value: date }),
      turn: (by: number) =>
        store.set({ month: addMonths(store.get().month, by) }),
      keydown(event: KeyboardEvent, el: HTMLElement) {
        const moved = roving.keydown(event, el)
        if (moved && !isSameMonth(moved.key, store.get().month)) {
          store.set({ month: startOfMonth(moved.key) })
        }
      },
    }
  },
  slots: (slot) => ({
    root: slot<object, MonthRootState>({
      state: (state, { api }) => {
        const { title, weekdays, weeks } = api.viewOf(state)
        return { title, weekdays, weeks }
      },
    }),
    grid: slot({ attrs: () => ({ role: "grid" }) }),
    day: slot<{ value: string }, { selected: boolean; outside: boolean }>({
      props: { value: "string" },
      selects: selects({ focused: ({ key }) => [key, null] }),
      state: (state, { key }) => ({
        selected: key === state.value,
        outside: !isSameMonth(key, state.month),
      }),
      attrs: (state, part) => ({
        type: "button",
        role: "gridcell",
        tabindex: part.api.roving.tabIndex(state, part),
        "aria-selected": String(part.key === state.value),
        "aria-label": formatDate(part.key, state.locale),
        "data-selected": part.key === state.value ? "" : undefined,
        "data-outside": isSameMonth(part.key, state.month) ? undefined : "",
      }),
      press: ({ api, key }) => api.select(key),
      on: { keydown: (event, { el, api }) => api.keydown(event, el!) },
      bind: (el, part) => part.api.roving.bind(el, part),
    }),
    previous: slot({
      attrs: () => ({ type: "button" }),
      press: ({ api }) => api.turn(-1),
    }),
    next: slot({
      attrs: () => ({ type: "button" }),
      press: ({ api }) => api.turn(1),
    }),
  }),
})

const createMonth = createPrimitiveFactory(month)

function Example(handle: Handle) {
  let locale = "en-US"
  const options = () => ({ defaultValue: "2026-10-16", locale })
  const calendar = createMonth(handle, {
    ...options(),
    onChange: () => handle.update(),
  })
  return () => (
    <div data-slot="stack">
      <select
        aria-label="Locale"
        value={locale}
        mix={on("change", (event) => {
          locale = event.currentTarget.value
          calendar.instance.setOptions({
            ...options(),
            id: calendar.instance.id,
          })
          handle.update()
        })}
      >
        <option value="en-US">English (US)</option>
        <option value="de-DE">Deutsch</option>
      </select>
      <div mix={calendar.mix.root()}>
        <div data-slot="row">
          <button aria-label="Previous month" mix={calendar.mix.previous()}>
            ‹
          </button>
          <span aria-live="polite" data-slot="month-heading">
            {calendar.root.title}
          </span>
          <button aria-label="Next month" mix={calendar.mix.next()}>
            ›
          </button>
        </div>
        <div aria-label={calendar.root.title} mix={calendar.mix.grid()}>
          <div role="row" data-slot="month-row">
            {calendar.root.weekdays.map((name) => (
              <span key={name} role="columnheader">
                {name}
              </span>
            ))}
          </div>
          {calendar.root.weeks.map((week) => (
            <div key={week[0]} role="row" data-slot="month-row">
              {week.map((day) => (
                <button key={day} mix={calendar.mix.day(day)}>
                  {Number(day.slice(8))}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export { Example }
