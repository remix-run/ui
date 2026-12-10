import { select as selectPrimitive } from "@ui-sdk/core/select"
import { learnLabels } from "./learn-labels.ts"
import { createMixins } from "./use-primitive.tsx"

let itemType: unknown

const parts = /* @__PURE__ */ createMixins(selectPrimitive, {
  onContextRender: (instance, children, mixins) => {
    itemType ??= mixins.item({ value: "" }).type
    learnLabels(instance.api.internal, children, itemType)
  },
})

const {
  Context,
  root,
  label,
  trigger,
  value,
  content,
  viewport,
  item,
  group,
  groupLabel,
  separator,
  scrollUpArrow,
  scrollDownArrow,
  formInput,
  valueInput,
  Present,
  State,
  useHandle,
} = parts

export {
  Context,
  root,
  label,
  trigger,
  value,
  content,
  viewport,
  item,
  group,
  groupLabel,
  separator,
  scrollUpArrow,
  scrollDownArrow,
  formInput,
  valueInput,
  Present,
  State,
  useHandle,
}
export { createSelectController } from "@ui-sdk/core/select"
export type * from "@ui-sdk/core/select"
