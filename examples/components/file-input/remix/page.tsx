import type { Handle } from "@remix-run/component"
import { fileKey } from "@ui-sdk/core/renderer"
import { createFileInput, formatFileSize } from "@ui-sdk/remix/file-input"
import { File, Upload, X } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const files = createFileInput(handle, {
    multiple: true,
    onChange: () => handle.update(),
  })

  return () => (
    <div mix={files.mix.root()}>
      <div data-slot="row">
        <p data-slot="hint">Drop files anywhere.</p>
        <button mix={files.mix.trigger()}>Upload Files</button>
      </div>
      <div
        data-variant="overlay"
        mix={files.mix.dropzone({ target: "document" })}
      >
        <div data-slot="stack">
          <Icon icon={Upload} />
          <p>Drop to attach</p>
        </div>
      </div>
      <div aria-label="Attachments" mix={files.mix.list()}>
        {files.state.value.map((file) => {
          const value = fileKey(file)
          return (
            <div key={value} mix={files.mix.item({ file, value })}>
              <Icon icon={File} />
              <span>{file.name}</span>
              <span data-slot="hint">{formatFileSize(file.size)}</span>
              <button mix={files.mix.itemRemove({ file, value })}>
                <Icon icon={X} />
              </button>
            </div>
          )
        })}
      </div>
      <input mix={files.mix.input()} />
    </div>
  )
}

export { Example }
