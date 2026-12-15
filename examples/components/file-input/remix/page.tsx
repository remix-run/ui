import type { Handle } from "remix/component"
import { createFileInput, formatFileSize } from "@ui-sdk/remix/file-input"
import { File, Upload, X } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const files = createFileInput(handle, {
    multiple: true,
  })

  return () => (
    <div mix={files}>
      <div data-slot="row">
        <p data-slot="hint">Drop files anywhere.</p>
        <button mix={files.trigger()}>Upload Files</button>
      </div>
      <div data-variant="overlay" mix={files.dropzone({ target: "document" })}>
        <div data-slot="stack">
          <Icon icon={Upload} />
          <p>Drop to attach</p>
        </div>
      </div>
      <div aria-label="Attachments" mix={files.list()}>
        {files.state.value.map((file, index) => {
          const item = files.item({ file })
          return (
            <div
              key={`${file.name}-${file.size}-${file.lastModified}-${index}`}
              mix={item}
            >
              <Icon icon={File} />
              <span>{file.name}</span>
              <span data-slot="hint">{formatFileSize(file.size)}</span>
              <button mix={item.remove()}>
                <Icon icon={X} />
              </button>
            </div>
          )
        })}
      </div>
      <files.FormInput />
    </div>
  )
}

export { Example }
