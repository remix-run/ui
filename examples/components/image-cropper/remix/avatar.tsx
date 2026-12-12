import { on, type Handle } from "@remix-run/component"
import { cropImage } from "@ui-sdk/remix/image"
import { createImageCropper, type ImageCrop } from "@ui-sdk/remix/image-cropper"

const photo = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="420"><rect width="640" height="420" fill="#e5e5e5"/><circle cx="460" cy="150" r="56" fill="#fafafa"/><path d="M0 280 120 170l110 100 120-130 130 125 90-60 70 40v175H0z" fill="#a3a3a3"/><path d="M0 330l160-80 120 70 150-80 210 85v95H0z" fill="#525252"/><path d="M0 380q160-35 320-10t320-5v55H0z" fill="#262626"/></svg>`
)}`

function Example(handle: Handle) {
  let crop: ImageCrop | undefined
  let result: string | undefined
  const picker = createImageCropper(handle, {
    src: photo,
    mode: "frame" as const,
    aspectRatio: 1,
    shape: "circle" as const,
    maxZoom: 4,
    onCropChange(next: ImageCrop) {
      crop = next
    },
  })

  handle.signal.addEventListener(
    "abort",
    () => {
      if (result) {
        URL.revokeObjectURL(result)
      }
    },
    { once: true }
  )

  async function save() {
    if (!crop) {
      return
    }
    const file = await cropImage(photo, crop, { width: 128, shape: "circle" })
    if (handle.signal.aborted) {
      return
    }
    if (result) {
      URL.revokeObjectURL(result)
    }
    result = URL.createObjectURL(file)
    handle.update()
  }

  return () => (
    <div aria-label="Profile photo" mix={picker.mix.root()}>
      <div mix={picker.mix.viewport()}>
        <img alt="Mountains at sunset" mix={picker.mix.image()} />
        <div mix={picker.mix.selection()} />
      </div>
      <div data-slot="row">
        <input mix={picker.mix.zoom()} />
        <button mix={picker.mix.rotate()}>Rotate</button>
      </div>
      <div data-slot="row">
        <button type="button" mix={on("click", save)}>
          Save Avatar
        </button>
        {result && (
          <img
            data-slot="image-cropper-avatar"
            src={result}
            alt="Your new avatar"
          />
        )}
      </div>
    </div>
  )
}

export { Example }
