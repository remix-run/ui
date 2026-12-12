import { type Handle } from "@remix-run/component"
import { createPrimitiveFactory } from "@ui-sdk/remix/primitive"
import { Icon } from "../../shared/remix/icon"
import {
  createTypeahead,
  definePrimitive,
  elements,
  idPart,
  isTypeaheadKey,
  labelOf,
} from "@ui-sdk/core"
import { Trash2 } from "lucide"

type EditListState = { command: string }

const editList = definePrimitive({
  name: "edit-list",
  state: (): EditListState => ({ command: "copy" }),
  api: (context) => {
    const typeahead = createTypeahead()
    return {
      keydown(event: KeyboardEvent) {
        if (!isTypeaheadKey(event)) {
          return
        }
        const commands = elements(context, "command")
        const current = commands.findIndex(
          (command) => command.key === context.store.get().command
        )
        const next = typeahead(
          event.key,
          commands.map((command) => labelOf(command.el)),
          current
        )
        if (next === -1) {
          return
        }
        event.preventDefault()
        context.store.set({ command: commands[next].key })
      },
    }
  },
  slots: (slot) => ({
    root: slot<object>({
      attrs: (state, part) => ({
        role: "listbox",
        tabindex: "0",
        "aria-activedescendant": `${part.id}-${idPart(state.command)}`,
      }),
      on: { keydown: (event, { api }) => api.keydown(event) },
    }),
    command: slot<{ value: string }>({
      props: { value: "string" },
      attrs: (state, part) => ({
        role: "option",
        id: `${part.id}-${idPart(part.key)}`,
        "aria-selected": String(state.command === part.key),
      }),
    }),
  }),
})

const createEditList = createPrimitiveFactory(editList)

function Example(handle: Handle) {
  const commands = createEditList(handle)
  return () => (
    <div aria-label="Edit" mix={commands.mix.root()}>
      <div mix={commands.mix.command("copy")}>
        Copy{" "}
        <kbd aria-hidden="true" data-slot="kbd">
          ⌘C
        </kbd>
      </div>
      <div mix={commands.mix.command("cut")}>
        Cut{" "}
        <kbd aria-hidden="true" data-slot="kbd">
          ⌘X
        </kbd>
      </div>
      <div mix={commands.mix.command("paste")}>
        Paste{" "}
        <kbd aria-hidden="true" data-slot="kbd">
          ⌘V
        </kbd>
      </div>
      <div aria-label="Delete" mix={commands.mix.command("delete")}>
        <Icon icon={Trash2} />
      </div>
    </div>
  )
}

export { Example }
