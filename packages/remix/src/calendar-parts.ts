import type { PartConfig } from "./use-primitive"

type WithGrid<P> = P & { childProps: { week: { index: number } } }

const calendarChildren = {
  grid: { week: "week", weekday: "weekday", weekdays: "weekdays", day: "day" },
} as const

const row: PartConfig = {
  idFrom: "index",
  prepare(props, parents) {
    if (parents?.grid && props.index !== undefined) {
      props.id ??= `${parents.grid.id}-${props.index}`
    }
  },
}

const calendarParts = {
  grid: {
    prepare(props) {
      props.offset ??= 0
      props.id ??= String(props.offset)
    },
  },
  week: row,
  weekday: row,
  weekdays: {
    prepare(props, parents) {
      if (parents?.grid) {
        props.id ??= parents.grid.id
      }
    },
  },
} satisfies Record<string, PartConfig>

const segmentParts = {
  segment: {
    prepare(props) {
      const key = (props.segment as { key?: string } | undefined)?.key
      if (key !== undefined) {
        props.id ??= key
      }
    },
  },
} satisfies Record<string, PartConfig>

export { calendarChildren, calendarParts, segmentParts }
export type { WithGrid }
