import { createRoot, on, ref, type Handle } from "remix/component"
import {
  createFileInput,
  createFileInputController,
} from "@ui-sdk/remix/file-input"
import { createField } from "@ui-sdk/remix/field"
import { classes as c, renderShell } from "./shell"
import {
  announcementFor,
  describe,
  sampleFile,
  validateName,
  type Variant,
} from "./variants"

type Log = (text: string) => void

const fileKeys = new WeakMap<File, number>()
let nextFileKey = 0

function keyOfFile(file: File) {
  let key = fileKeys.get(file)
  if (key === undefined) {
    key = ++nextFileKey
    fileKeys.set(file, key)
  }
  return key
}

function InnerZone(handle: Handle<{ log: Log }>) {
  const input = createFileInput(handle, {
    onValueChange: (_, details) =>
      handle.props.log(`inner ${describe(details)}`),
  })
  return () => (
    <div mix={input.root()}>
      <div class={c.zone} mix={input.dropzone()}>
        Inner zone
      </div>
      <input mix={input.input()} />
    </div>
  )
}

function Card(handle: Handle<{ variant: Variant; log: Log }>) {
  const { variant, log } = handle.props
  const controller = variant.controller
    ? createFileInputController()
    : undefined
  const field = variant.field ? createField(handle) : undefined
  const page = typeof variant.dropzone === "object"
  let files: File[] = []
  let note: HTMLTextAreaElement | null = null
  const noteRef = ref((el: HTMLTextAreaElement) => {
    note = el
  })
  const input = createFileInput(handle, {
    ...variant.props,
    ...(variant.controlled && { value: files }),
    validate: variant.validate ? validateName : undefined,
    announcement: announcementFor(variant),
    controller,
    onValueChange(value, details) {
      log(describe(details))
      files = value
      if (variant.controlled) {
        handle.update()
      }
    },
    onReject(rejected, details) {
      log(describe({ ...details, rejected }))
    },
  })
  const dropzone = {
    target: page ? ("document" as const) : undefined,
    pasteTarget: variant.pasteTarget ? () => note : undefined,
  }

  return () => {
    if (variant.controlled) {
      input.setOptions({ value: files })
    }
    const trigger = variant.trigger && (
      <button
        class={c.button}
        mix={[...(field ? [field.control()] : []), input.trigger()]}
      >
        Choose files
      </button>
    )
    const body = (
      <div class={c.root} mix={input.root()}>
        {variant.dropzone ? (
          <div class={page ? c.page : c.zone} mix={input.dropzone(dropzone)}>
            <span>{page ? "Drop files anywhere" : "Drop files here"}</span>
            {trigger}
            {variant.nested && <InnerZone log={log} />}
          </div>
        ) : (
          trigger
        )}
        {variant.list && (
          <div class={c.list} aria-label="Files" mix={input.list()}>
            {input.state.value.map((file) => (
              <div
                key={keyOfFile(file)}
                class={c.item}
                mix={input.item({ file })}
              >
                {file.name}
                <button class={c.remove} mix={input.itemRemove({ file })}>
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
        <input mix={input.input()} />
      </div>
    )

    const fieldError = field?.error()
    return (
      <form class={c.form}>
        {page && <span>Drag files over the window.</span>}
        {field ? (
          <div mix={field.root()}>
            <label mix={field.label()}>Files</label>
            {body}
            <p class={c.description} mix={field.description()}>
              Required.
            </p>
            {fieldError?.present && (
              <p class={c.error} mix={fieldError}>
                {fieldError.state.message}
              </p>
            )}
          </div>
        ) : (
          body
        )}
        {variant.pasteTarget && (
          <textarea class={c.note} aria-label="Paste here" mix={noteRef} />
        )}
        {controller && (
          <div class="flex gap-2">
            <button
              type="button"
              class={c.button}
              mix={on("click", () => {
                controller.addFiles([sampleFile()])
              })}
            >
              Add a sample file
            </button>
            <button
              type="button"
              class={c.button}
              mix={on("click", () => {
                controller.open()
              })}
            >
              Open the picker
            </button>
            <button
              type="button"
              class={c.button}
              mix={on("click", () => {
                controller.clear()
              })}
            >
              Clear
            </button>
          </div>
        )}
        <div class="flex gap-2">
          <button type="submit" class={c.button}>
            Submit
          </button>
          <button type="reset" class={c.button}>
            Reset
          </button>
        </div>
      </form>
    )
  }
}

function mount(root: HTMLElement) {
  renderShell(root, (slot, variant, log) =>
    createRoot(slot).render(<Card variant={variant} log={log} />)
  )
}

export { mount }
