import { createRoot, on, ref, type Handle } from "@remix-run/component"
import { fileKey } from "@ui-sdk/core/renderer"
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

function Fixture(handle: Handle) {
  const options = fileInputOptions()
  let action = ""
  let count = 0
  let submitted = ""
  let attachments: File[] = []
  let noteEl: HTMLTextAreaElement | null = null
  let changed = false
  let syncing = false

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

  const field = createField(handle, { onChange: () => handle.update() })
  const attachmentOptions = () => ({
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
  const main = createFileInput(handle, {
    ...attachmentOptions(),
    onChange: () => {
      if (!syncing) {
        handle.update()
      }
    },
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
      syncing = true
      try {
        main.instance.setOptions({
          ...attachmentOptions(),
          id: main.instance.id,
        })
      } finally {
        syncing = false
      }
    }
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
          <div mix={field.mix.root()}>
            <label mix={field.mix.label()}>{f.field.label}</label>
            <div class="file-input" mix={main.mix.root()}>
              <div
                class="zone"
                role="group"
                aria-label={f.zone.label}
                mix={main.mix.dropzone({ pasteTarget: () => noteEl })}
              >
                <p>{main.root.dragging ? f.zone.dragging : f.zone.text}</p>
                <button mix={[field.mix.control(), main.mix.trigger()]}>
                  {f.trigger.label}
                </button>
              </div>
              <div
                aria-label={f.list.label}
                class="file-list"
                mix={main.mix.list()}
              >
                {(main.state.value as readonly File[]).map((file) => {
                  const key = fileKey(file)
                  return (
                    <div
                      key={key}
                      class="file-item"
                      mix={main.mix.item({ file, value: key })}
                    >
                      <span>{file.name}</span>
                      <button mix={main.mix.itemRemove({ file, value: key })}>
                        ×
                      </button>
                    </div>
                  )
                })}
              </div>
              <input mix={main.mix.input()} />
            </div>
            <p mix={field.mix.description()}>{f.field.description}</p>
            {field.error({ match: "valueMissing" }).present ? (
              <p
                class="field-error"
                mix={field.mix.error({ match: "valueMissing" })}
              >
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
        <div mix={avatar.mix.root()}>
          <button mix={avatar.mix.trigger()}>{f.avatar.label}</button>
          <input mix={avatar.mix.input()} />
        </div>
        <div mix={folder.mix.root()}>
          <button mix={folder.mix.trigger()}>{f.folder.label}</button>
          <input mix={folder.mix.input()} />
        </div>
        {page ? (
          <div mix={page.mix.root()}>
            <div
              class="page-zone"
              role="group"
              aria-label={f.page.label}
              mix={page.mix.dropzone({ target: "document" })}
            >
              {f.page.text}
            </div>
            <input mix={page.mix.input()} />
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
