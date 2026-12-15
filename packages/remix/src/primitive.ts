import type { Primitive } from "@ui-sdk/core"
import type { FactoryConfig, PrimitiveFactory } from "./primitive-types"
import { bindPrimitive as bind } from "./use-primitive"

/** Create a Remix behavior factory for a custom primitive. @experimental */
const bindPrimitive: <P extends Primitive>(
  primitive: P,
  config?: FactoryConfig
) => PrimitiveFactory<P> = bind

export { bindPrimitive }
export type {
  FactoryConfig,
  LifecycleScope,
  PrimitiveBehavior,
  PrimitiveFactory,
  SlotView,
  UpdateHandle,
} from "./primitive-types"
