import { on, type Handle } from "@remix-run/component"
import { cropImage } from "@ui-sdk/remix/image"
import { createImageCropper, type ImageCrop } from "@ui-sdk/remix/image-cropper"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const photo = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="420"><rect width="640" height="420" fill="#e5e5e5"/><circle cx="460" cy="150" r="56" fill="#fafafa"/><path d="M0 280 120 170l110 100 120-130 130 125 90-60 70 40v175H0z" fill="#a3a3a3"/><path d="M0 330l160-80 120 70 150-80 210 85v95H0z" fill="#525252"/><path d="M0 380q160-35 320-10t320-5v55H0z" fill="#262626"/></svg>`
)}`

const ratios = [
  { value: "free", label: "Free", ratio: undefined },
  { value: "square", label: "Square", ratio: 1 },
  { value: "landscape", label: "4:3", ratio: 4 / 3 },
  { value: "wide", label: "16:9", ratio: 16 / 9 },
]

const handles = ["nw", "n", "ne", "e", "se", "s", "sw", "w"] as const

function Example(handle: Handle) {
  let crop: ImageCrop | undefined
  let result: string | undefined
  const ratioSelect = createSelect(handle, {
    defaultValue: "free",
    items: ratios,
    onValueChange(next) {
      picker.instance.setOptions({
        ...options,
        id: picker.instance.id,
        aspectRatio: ratios.find((item) => item.value === next)?.ratio,
      })
    },
    onChange: () => handle.update(),
  })
  const options = {
    src: photo,
    minWidth: 64,
    minHeight: 64,
    onCropChange(next: ImageCrop) {
      crop = next
    },
  }
  const picker = createImageCropper(handle, options)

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
    const file = await cropImage(photo, crop)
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
    <div data-slot="stack">
      <div data-slot="controls">
        <button aria-label="Aspect ratio" mix={ratioSelect.mix.trigger()}>
          <span mix={ratioSelect.mix.value()}>{ratioSelect.value.label}</span>
          <Icon icon={ChevronDown} />
        </button>
        {ratioSelect.content.present && (
          <div mix={ratioSelect.mix.content()}>
            {ratios.map((item) => (
              <div
                key={item.value}
                mix={ratioSelect.mix.item(item.value, { label: item.label })}
              >
                {item.label}
                {ratioSelect.itemIndicator({ item: item.value }).present && (
                  <span
                    mix={ratioSelect.mix.itemIndicator({ item: item.value })}
                  >
                    <Icon icon={Check} />
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
        <button type="button" data-variant="solid" mix={on("click", save)}>
          Crop
        </button>
      </div>
      <div aria-label="Photo" mix={picker.mix.root()}>
        <div mix={picker.mix.viewport()}>
          <img alt="Mountains at sunset" mix={picker.mix.image()} />
          <div mix={picker.mix.selection()}>
            <div mix={picker.mix.grid()} />
          </div>

          {handles.map((position) => (
            <div key={position} mix={picker.mix.handle({ position })} />
          ))}
        </div>
      </div>
      <div data-slot="image-cropper-result">
        {result && <img src={result} alt="Your crop" />}
      </div>
    </div>
  )
}

export { Example }
