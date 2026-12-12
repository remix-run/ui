import { tokenInput as tokenInputPrimitive } from "@ui-sdk/core/token-input"
import { createPrimitiveFactory } from "./use-primitive"

/**
 * Mix editable text with tokens for files, people, tags, and other references.
 * @experimental
 */
const createTokenInput =
  /* @__PURE__ */ createPrimitiveFactory(tokenInputPrimitive)

export { createTokenInput }
export {
  createTokenInputController,
  defaultCodec,
  fromText,
  toLabel,
  toText,
} from "@ui-sdk/core/token-input"
export type {
  UndoStackOptions,
  TextEditorAdapter,
  TextRange,
  Token,
  TokenCodec,
  TokenDeletion,
  TokenInputApi,
  TokenInputChangeOptions,
  TokenInputController,
  TokenInputEditorProps,
  TokenInputEditorState,
  TokenInputOptions,
  TokenInputPrimitive,
  TokenInputTokenProps,
  TokenInputTokenState,
  TokenInputValue,
  TokenInputSubmitDetails,
  TokenInputValueChangeDetails,
  TokenInputValueChangeReason,
  TokenInsert,
} from "@ui-sdk/core/token-input"
