import { createRoot, on, ref, type Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import {
  createFileInput,
  type FileInputValueChangeDetails,
  type FileRejection,
} from "@ui-sdk/remix/file-input"
import {
  describeChange,
  fileInputFixture as f,
  fileInputOptions,
  serializeFiles,
} from "tests/fixtures/file-input.ts"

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

function Fixture(handle: Handle) {
  const options = fileInputOptions()
  let action = ""
  let count = 0
  let submitted = ""
  let attachments: File[] = []
  let noteEl: HTMLTextAreaElement | null = null
  let changed = false

  const callbacks = (kind: string) => ({
    onValueChange: (value: File[], details: FileInputValueChangeDetails) => {
      if (options.cancel) {
        details.cancel()
      }
      changed = true
      queueMicrotask(() => {
        changed = false
      })
      action = describeChange(kind, details)
      count += 1
      const ignored =
        options.ignoreRemovals && details.reason === "remove-press"
      if (kind === "attachments" && !details.canceled && !ignored) {
        attachments = value
      }
      handle.update()
    },
    onReject: (rejected: FileRejection[], details: { reason: string }) => {
      if (!changed) {
        action = describeChange(kind, { ...details, rejected })
        handle.update()
      }
    },
  })

  const field = createField(handle)
  const main = createFileInput(handle, {
    name: options.name,
    accept: f.attachments.accept,
    multiple: options.multiple,
    maxFiles: options.maxFiles,
    maxSize: f.attachments.maxSize,
    minSize: f.attachments.minSize,
    required: options.required,
    disabled: options.disabled,
    ...(options.controlled && { value: attachments }),
    ...callbacks("attachments"),
  })

  const avatar = createFileInput(handle, {
    accept: f.avatar.accept,
    capture: f.avatar.capture,
    ...callbacks("avatar"),
  })

  const folder = createFileInput(handle, {
    directory: true,
    ...callbacks("folder"),
  })

  const page = options.page
    ? createFileInput(handle, {
        multiple: true,
        ...callbacks("page"),
      })
    : undefined

  return () => {
    if (options.controlled) {
      main.setOptions({ value: attachments })
    }
    const fieldError = field.error({ match: "valueMissing" })
    const mainRoot = main.root()
    return (
      <div class="fixture">
        <button>Before</button>
        <form
          class="form"
          id={f.formId}
          aria-label={f.formLabel}
          mix={on("submit", (event) => {
            event.preventDefault()
            submitted = serializeFiles(event.currentTarget)
            handle.update()
          })}
        >
          <div mix={field.root()}>
            <label mix={field.label()}>{f.field.label}</label>
            <div class="file-input" mix={mainRoot}>
              <div
                class="zone"
                role="group"
                aria-label={f.zone.label}
                mix={main.dropzone({ pasteTarget: () => noteEl })}
              >
                <p>{mainRoot.state.dragging ? f.zone.dragging : f.zone.text}</p>
                <button mix={[field.control(), main.trigger()]}>
                  {f.trigger.label}
                </button>
              </div>
              <div
                aria-label={f.list.label}
                class="file-list"
                mix={main.list()}
              >
                {(main.state.value as readonly File[]).map((file) => (
                  <div
                    key={keyOfFile(file)}
                    class="file-item"
                    mix={main.item({ file })}
                  >
                    <span>{file.name}</span>
                    <button mix={main.itemRemove({ file })}>×</button>
                  </div>
                ))}
              </div>
              <input mix={main.input()} />
            </div>
            <p mix={field.description()}>{f.field.description}</p>
            {fieldError.present ? (
              <p class="field-error" mix={fieldError}>
                {f.field.error}
              </p>
            ) : null}
          </div>
          <label>
            {f.note.label}
            <textarea
              name={f.note.name}
              mix={ref((node) => {
                noteEl = node
                return () => {
                  noteEl = null
                }
              })}
            />
          </label>
          <div class="row">
            <button type="submit">Send</button>
            <button type="reset">Reset</button>
          </div>
        </form>
        <div mix={avatar.root()}>
          <button mix={avatar.trigger()}>{f.avatar.label}</button>
          <input mix={avatar.input()} />
        </div>
        <div mix={folder.root()}>
          <button mix={folder.trigger()}>{f.folder.label}</button>
          <input mix={folder.input()} />
        </div>
        {page ? (
          <div mix={page.root()}>
            <div
              class="page-zone"
              role="group"
              aria-label={f.page.label}
              mix={page.dropzone({ target: "document" })}
            >
              {f.page.text}
            </div>
            <input mix={page.input()} />
          </div>
        ) : null}
        <button>After</button>
        <output role="status" aria-label="Last action">
          {action}
        </output>
        <output role="status" aria-label="Actions">
          {count}
        </output>
        <output role="status" aria-label="Submitted">
          {submitted}
        </output>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
