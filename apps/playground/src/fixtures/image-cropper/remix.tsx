import { createRoot, on, type Handle } from "@remix-run/component"
import {
  createImageCropper,
  createImageCropperController,
} from "@ui-sdk/remix/image-cropper"
import {
  describeCrop,
  imageCropperFixture,
} from "tests/fixtures/image-cropper.ts"
import { imageCropperOptions } from "tests/fixtures/page.ts"

function Fixture(handle: Handle) {
  const controller = createImageCropperController()
  let action = ""
  let committed = ""
  const { cancel, ...options } = imageCropperOptions()

  const cropper = createImageCropper(handle, {
    src: imageCropperFixture.src,
    controller,
    ...options,
    onCropChange: (crop, details) => {
      if (cancel && details.reason !== "image-load") {
        return details.cancel()
      }
      action = `${describeCrop(crop)}:${details.reason}`
      handle.update()
    },
    onCropCommit: (crop, details) => {
      committed = `${describeCrop(crop)}:${details.reason}`
      handle.update()
    },
  })

  return () => (
    <div class="fixture">
      <button type="button">Before</button>
      <div aria-label={imageCropperFixture.label} mix={cropper.mix.root()}>
        <div mix={cropper.mix.viewport()}>
          <img alt={imageCropperFixture.alt} mix={cropper.mix.image()} />
          <div mix={cropper.mix.selection()}>
            <div mix={cropper.mix.grid()} />
          </div>
          {imageCropperFixture.handles.map((position) => (
            <div key={position} mix={cropper.mix.handle({ position })} />
          ))}
        </div>
        <input mix={cropper.mix.zoom()} />
        <button mix={cropper.mix.rotate()}>Rotate</button>
        <button mix={cropper.mix.flip()}>Flip</button>
      </div>
      <button type="button">After</button>
      <button
        type="button"
        mix={on("click", () => {
          controller.setCrop({ x: 0, y: 0, width: 100, height: 100 })
        })}
      >
        Use corner
      </button>
      <output role="status" aria-label="Last action">
        {action}
      </output>
      <output aria-label="Committed">{committed}</output>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
