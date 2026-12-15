import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import {
  createTokenInput,
  fromText,
  toText,
  type TokenCodec,
} from "@ui-sdk/remix/token-input"
import { getLog } from "../../../shared/remix/log"

const chat: TokenCodec = {
  format: (token) => `<@${token.value}>`,
  parse: (text) =>
    text.split(/(<@[\w.-]+>)/).map((part) => {
      const id = /^<@([\w.-]+)>$/.exec(part)?.[1]
      return id ? { type: "mention", value: id, label: `@${id}` } : part
    }),
}

const draft = fromText("Ping <@hollis> and <@ines> about the launch", chat)

function Example(handle: Handle) {
  const log = getLog(handle)
  const field = createField(handle)
  const input = createTokenInput(handle, {
    codec: chat,
    copy: "label",
    defaultValue: draft,
    onValueChange: (value) => log(toText(value, chat)),
  })
  return () => (
    <div mix={field}>
      <field.Context>
        <label mix={field.label()}>Message</label>
        <div mix={input.editor()} />
      </field.Context>
    </div>
  )
}

export { Example }
