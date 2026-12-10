import { combobox as comboboxPrimitive } from "@ui-sdk/core/combobox"
import { learnLabels } from "./learn-labels.ts"
import { createMixins } from "./use-primitive.tsx"

let itemType: unknown

const parts = /* @__PURE__ */ createMixins(comboboxPrimitive, {
  onContextRender: (instance, children, mixins) => {
    itemType ??= mixins.item({ value: "" }).type
    learnLabels(instance.api.internal, children, itemType)
  },
})

const {
  Context,
  root,
  label,
  input,
  content,
  viewport,
  header,
  list,
  item,
  group,
  groupLabel,
  separator,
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
  input,
  content,
  viewport,
  header,
  list,
  item,
  group,
  groupLabel,
  separator,
  formInput,
  valueInput,
  Present,
  State,
  useHandle,
}
export { createComboboxController } from "@ui-sdk/core/combobox"
export type * from "@ui-sdk/core/combobox"
