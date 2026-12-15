import { selectAllKey } from "@ui-sdk/core/renderer"
import { behaviors } from "./bindings"
import type { Internal } from "./primitive-types"
import type { PartConfig } from "./use-primitive"

const item: PartConfig = {
  subscribeError({ id, value }, instance) {
    if (id != null && id !== "[object Object]") {
      return
    }
    if (value == null) {
      return "Subscribe to an item with a stable id or value."
    }
    if (
      typeof value === "object" &&
      typeof behaviors.get(instance)?.applied.itemToValue !== "function"
    ) {
      const record = value as { id?: unknown; value?: unknown }
      const key = record.value ?? record.id
      if (key == null || typeof key === "object") {
        return "For object values, supply itemToValue or a stable id."
      }
    }
  },
}

const itemChild: PartConfig = {
  prepare(props, parents) {
    const parent = parents?.item
    if (parent) {
      props.id ??= parent.id ?? String(parent.value)
    }
  },
}

const selectAll: PartConfig = {
  prepare(props, parents) {
    props.id ??= selectAllKey(parents?.group?.id as string | undefined)
  },
}

const formInput: PartConfig = {
  state(base, instance) {
    const { multiple } = instance.get() as { multiple: boolean }
    const values = multiple
      ? (instance.api as Internal).internal!.serialized!()
      : []
    return { ...base, values }
  },
}

type WithFormInput<P> = P & {
  states: {
    "form-input": {
      readonly values: readonly string[]
    }
  }
}

export { item, itemChild, formInput, selectAll }
export type { WithFormInput }
