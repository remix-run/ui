import { stepper as stepperPrimitive } from "@ui-sdk/core/stepper"
import { bindPrimitive } from "./use-primitive"

/**
 * Steps a person goes through in order, like a checkout or a setup wizard,
 * with the current step's content and buttons to move between them.
 * @experimental
 */
const createStepper = /* @__PURE__ */ bindPrimitive(stepperPrimitive, {
  parts: {
    item: {
      // Pre-register items so SSR order and status resolve before triggers and panels render.
      prepare(props, _, instance) {
        instance.part("item", props, true)
      },
    },
  },
  children: {
    item: {
      trigger: "trigger",
      indicator: "indicator",
      separator: "separator",
      title: "title",
      description: "description",
    },
  },
})

export { createStepper }
export { createStepperController } from "@ui-sdk/core/stepper"
export type {
  StepperApi,
  StepperChangeOptions,
  StepperController,
  StepperDescriptionState,
  StepperIndicatorState,
  StepperItemProps,
  StepperItemState,
  StepperListState,
  StepperNextState,
  StepperOptions,
  StepperOrientation,
  StepperPanelProps,
  StepperPanelState,
  StepperPreviousState,
  StepperPrimitive,
  StepperSeparatorState,
  StepperState,
  StepperStatus,
  StepperTitleState,
  StepperTriggerState,
  StepperValueChangeReason,
} from "@ui-sdk/core/stepper"
