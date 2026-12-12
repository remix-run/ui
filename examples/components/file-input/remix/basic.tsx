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
      <div mix={files.mix.dropzone()}>
        <Icon icon={Upload} />
        <p>Drag and drop files here</p>
        <p data-slot="hint">Or paste them from your clipboard.</p>
        <button mix={files.mix.trigger()}>Browse Files</button>
      </div>
      <div aria-label="Files" mix={files.mix.list()}>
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
