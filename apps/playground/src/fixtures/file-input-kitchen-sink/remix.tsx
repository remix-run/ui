import { createRoot, on, ref, type Handle } from "@remix-run/component"
import { fileKey } from "@ui-sdk/core/renderer"
import {
  createFileInput,
  createFileInputController,
  type FileInputOptions,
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

function InnerZone(handle: Handle<{ log: Log }>) {
  const input = createFileInput(handle, {
    onValueChange: (_, details) =>
      handle.props.log(`inner ${describe(details)}`),
  })
  return () => (
    <div mix={input.mix.root()}>
      <div class={c.zone} mix={input.mix.dropzone()}>
        Inner zone
      </div>
      <input mix={input.mix.input()} />
    </div>
  )
}

function Card(handle: Handle<{ variant: Variant; log: Log }>) {
  const { variant, log } = handle.props
  const controller = variant.controller
    ? createFileInputController()
    : undefined
  const field = variant.field
    ? createField(handle, { onPresent: () => handle.update() })
    : undefined
  const page = typeof variant.dropzone === "object"
  let files: File[] = []
  let note: HTMLTextAreaElement | null = null
  const noteRef = ref((el: HTMLTextAreaElement) => {
    note = el
  })
  const onValueChange: FileInputOptions["onValueChange"] = (value, details) => {
    log(describe(details))
    files = value
    if (variant.controlled) {
      input.instance.setOptions({ ...options(), id: input.instance.id })
    }
  }
  const onReject: FileInputOptions["onReject"] = (rejected, details) =>
    log(describe({ ...details, rejected }))
  const options = () => ({
    ...variant.props,
    ...(variant.controlled && { value: files }),
    validate: variant.validate ? validateName : undefined,
    announcement: announcementFor(variant),
    controller,
    onValueChange,
    onReject,
  })
  const input = createFileInput(handle, {
    ...options(),
    onChange: () => handle.update(),
  })
  const dropzone = {
    target: page ? ("document" as const) : undefined,
    pasteTarget: variant.pasteTarget ? () => note : undefined,
  }

  return () => {
    const trigger = variant.trigger && (
      <button
        class={c.button}
        mix={[...(field ? [field.mix.control()] : []), input.mix.trigger()]}
      >
        Choose files
      </button>
    )
    const body = (
      <div class={c.root} mix={input.mix.root()}>
        {variant.dropzone ? (
          <div
            class={page ? c.page : c.zone}
            mix={input.mix.dropzone(dropzone)}
          >
            <span>{page ? "Drop files anywhere" : "Drop files here"}</span>
            {trigger}
            {variant.nested && <InnerZone log={log} />}
          </div>
        ) : (
          trigger
        )}
        {variant.list && (
          <div class={c.list} aria-label="Files" mix={input.mix.list()}>
            {input.state.value.map((file) => {
              const value = fileKey(file)
              const props = { file, value }
              return (
                <div key={value} class={c.item} mix={input.mix.item(props)}>
                  {file.name}
                  <button class={c.remove} mix={input.mix.itemRemove(props)}>
                    ×
                  </button>
                </div>
              )
            })}
          </div>
        )}
        <input mix={input.mix.input()} />
      </div>
    )

    return (
      <form class={c.form}>
        {page && <span>Drag files over the window.</span>}
        {field ? (
          <div mix={field.mix.root()}>
            <label mix={field.mix.label()}>Files</label>
            {body}
            <p class={c.description} mix={field.mix.description()}>
              Required.
            </p>
            {field.error.present && (
              <p class={c.error} mix={field.mix.error()}>
                {field.error.message}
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
