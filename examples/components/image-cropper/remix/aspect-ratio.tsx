import { createImageCropper } from "@ui-sdk/remix/image-cropper"
import { on, type Handle } from "@remix-run/component"

const photo = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="420"><rect width="640" height="420" fill="#e5e5e5"/><circle cx="460" cy="150" r="56" fill="#fafafa"/><path d="M0 280 120 170l110 100 120-130 130 125 90-60 70 40v175H0z" fill="#a3a3a3"/><path d="M0 330l160-80 120 70 150-80 210 85v95H0z" fill="#525252"/><path d="M0 380q160-35 320-10t320-5v55H0z" fill="#262626"/></svg>`
)}`

const ratios = [
  { label: "Free", value: undefined },
  { label: "Square", value: 1 },
  { label: "Wide", value: 16 / 9 },
]

const handles = ["nw", "n", "ne", "e", "se", "s", "sw", "w"] as const

function Example(handle: Handle) {
  let aspectRatio: number | undefined
  const options = { src: photo, minWidth: 64, minHeight: 64 }
  const cropper = createImageCropper(handle, options)

  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        {ratios.map((ratio) => (
          <button
            key={ratio.label}
            type="button"
            aria-pressed={aspectRatio === ratio.value}
            mix={on("click", () => {
              aspectRatio = ratio.value
              cropper.instance.setOptions({
                ...options,
                id: cropper.instance.id,
                aspectRatio,
              })
              handle.update()
            })}
          >
            {ratio.label}
          </button>
        ))}
      </div>
      <div aria-label="Photo" mix={cropper.mix.root()}>
        <div mix={cropper.mix.viewport()}>
          <img alt="Mountains at sunset" mix={cropper.mix.image()} />
          <div mix={cropper.mix.selection()}>
            <div mix={cropper.mix.grid()} />
          </div>
          {handles.map((position) => (
            <div key={position} mix={cropper.mix.handle({ position })} />
          ))}
        </div>
        <div data-slot="row">
          <button mix={cropper.mix.flip()}>Flip</button>
          <button mix={cropper.mix.flip({ direction: "vertical" })}>
            Flip Vertically
          </button>
        </div>
      </div>
    </div>
  )
}

export { Example }
