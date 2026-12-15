import { createElement, Fragment, type Handle } from "@remix-run/component"
import { subscribeBehavior, type Instance } from "./bindings"
import type * as T from "./primitive-types"

type FormInputKind =
  | "input"
  | "group-input"
  | "hidden-input"
  | "textarea"
  | "multi"
  | "date-picker"
  | "radio"
  | "rating"

type FormInputPropsOf<Kind extends FormInputKind> = Kind extends "radio"
  ? T.RadioFormInputProps
  : Record<string, never>

type PartView = T.SlotView<Record<string, unknown>>
type MultiView = T.SlotView<{ values: readonly string[] }>

function SingleFormInput(
  handle: Handle<{ tag: "input" | "textarea"; part: PartView }>
) {
  handle.props.part.subscribe(handle, "present")
  return () =>
    handle.props.part.present
      ? createElement(handle.props.tag, { mix: handle.props.part })
      : null
}

function MultiFormInput(
  handle: Handle<{
    part: MultiView
    instance: Instance
    valueInput: T.LookupPart
  }>
) {
  handle.props.part.subscribe(handle)
  return () => {
    const { part, instance, valueInput } = handle.props
    if (!part.present) {
      return null
    }
    const values = part.state.values
    if (!values.length) {
      return createElement("textarea", { mix: part })
    }
    return createElement(
      Fragment,
      undefined,
      createElement("textarea", { mix: part }),
      ...values.map((key) =>
        createElement("input", { key, mix: valueInput(instance, key) })
      )
    )
  }
}

function DatePickerFormInput(
  handle: Handle<{ start: PartView; end: PartView }>
) {
  handle.props.start.subscribe(handle, "present")
  handle.props.end.subscribe(handle, "present")
  return () => {
    const { start, end } = handle.props
    if (!start.present && !end.present) {
      return null
    }
    if (start.present && end.present) {
      return createElement(
        Fragment,
        undefined,
        createElement("input", { key: "start", mix: start }),
        createElement("input", { key: "end", mix: end })
      )
    }
    return createElement("input", { mix: start.present ? start : end })
  }
}

function RadioFormInput(
  handle: Handle<
    T.RadioFormInputProps & { instance: Instance; input: T.LookupPart }
  >
) {
  return () => {
    const { values, instance, input } = handle.props
    if (!values.length) {
      return null
    }
    return createElement(
      Fragment,
      undefined,
      ...values.map((entry) => {
        const value = typeof entry === "string" ? entry : entry.value
        const props =
          typeof entry === "string"
            ? value
            : { value: entry.value, disabled: entry.disabled }
        return createElement("input", {
          key: value,
          mix: input(instance, props),
        })
      })
    )
  }
}

function RatingFormInput(
  handle: Handle<{ instance: Instance; input: T.LookupPart }>
) {
  subscribeBehavior(handle.props.instance, handle)
  return () => {
    const { instance, input } = handle.props
    const api = instance.api as {
      internal: { max: () => number; values: (index: number) => number[] }
    }
    const max = api.internal.max()
    const inputs = []
    for (let index = 1; index <= max; index++) {
      for (const score of api.internal.values(index)) {
        const value = String(score)
        inputs.push(
          createElement("input", { key: value, mix: input(instance, value) })
        )
      }
    }
    return createElement(Fragment, undefined, ...inputs)
  }
}

function createFormInput(
  kind: FormInputKind,
  instance: Instance,
  find: (name: string) => T.LookupPart
) {
  if (kind === "multi") {
    const part = find("form-input")(instance) as MultiView
    const valueInput = find("value-input")
    return function FormInput(_handle: Handle<Record<string, never>>) {
      return () => createElement(MultiFormInput, { part, instance, valueInput })
    }
  }
  if (kind === "date-picker") {
    const hidden = find("hidden-input")
    const start = hidden(instance) as PartView
    const end = hidden(instance, { end: true }) as PartView
    return function FormInput(_handle: Handle<Record<string, never>>) {
      return () => createElement(DatePickerFormInput, { start, end })
    }
  }
  if (kind === "radio") {
    const input = find("input")
    return function FormInput(handle: Handle<T.RadioFormInputProps>) {
      return () =>
        createElement(RadioFormInput, {
          values: handle.props.values,
          instance,
          input,
        })
    }
  }
  if (kind === "rating") {
    const input = find("input")
    return function FormInput(_handle: Handle<Record<string, never>>) {
      return () => createElement(RatingFormInput, { instance, input })
    }
  }
  const tag = kind === "textarea" ? "textarea" : "input"
  const slot = kind === "textarea" ? "form-input" : kind
  const part = find(slot)(instance) as PartView
  return function FormInput(_handle: Handle<Record<string, never>>) {
    return () => createElement(SingleFormInput, { tag, part })
  }
}

export { createFormInput }
export type { FormInputKind, FormInputPropsOf }
