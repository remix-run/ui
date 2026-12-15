import {
  tokenInput as tokenInputPrimitive,
  type Token,
} from "@ui-sdk/core/token-input"
import { isBrowser } from "./bindings"
import { createTokenInputContext, withFieldOptions } from "./context"
import type { UpdateHandle } from "./primitive-types"
import { bindPrimitive } from "./use-primitive"

const tokenInputChildren = { token: { remove: "token-remove" } } as const

type TokenInputWithChild = typeof tokenInputPrimitive & {
  childProps: { "token-remove": { token?: string } }
}

/**
 * Mix editable text with tokens for files, people, tags, and other references.
 * @experimental
 */
const createTokenInput = /* @__PURE__ */ bindPrimitive(
  tokenInputPrimitive as TokenInputWithChild,
  {
    parts: {
      editor: { fieldControl: true },
      token: { idFrom: "token" },
      "token-remove": {
        idFrom: "token",
        prepare(props, parents) {
          if (parents?.token?.token !== undefined) {
            props.token ??= parents.token.token
          }
        },
      },
    },
    children: tokenInputChildren,
    context: createTokenInputContext,
    formInput: "textarea",
    setup: withFieldOptions,
  }
)

type Input = ReturnType<typeof createTokenInput>

/**
 * A host element created by the token input editor for custom token rendering.
 * @experimental
 */
type TokenHost = {
  /** Stable identifier for the token host. */
  id: string
  /** DOM element inside the editor to portal custom token markup into. */
  host: HTMLElement
  /** Parsed token record rendered in this host. */
  token: Token
  /** Token and remove part views for this token. */
  parts: {
    token: ReturnType<Input["token"]>
    remove: ReturnType<ReturnType<Input["token"]>["remove"]>
  }
}

/**
 * Call in setup to replace the editor's default labels. Render a keyed Portal into each host.
 * @experimental
 */
function bindTokens(handle: UpdateHandle, input: Input) {
  if (!isBrowser || handle.signal.aborted) {
    return () => [] as TokenHost[]
  }
  input.subscribe(handle)
  input.api.internal.setCustom(true)
  handle.signal.addEventListener(
    "abort",
    () => input.api.internal.setCustom(false),
    { once: true }
  )
  return () =>
    input.api.internal.hosts().map<TokenHost>(({ id, host }) => {
      const part = input.token({ token: id })
      return {
        id,
        host,
        token: part.state.token,
        parts: { token: part, remove: part.remove() },
      }
    })
}

export { bindTokens, createTokenInput, type TokenHost }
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
