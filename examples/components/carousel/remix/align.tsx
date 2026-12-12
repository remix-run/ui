import { Check, ChevronDown, ChevronLeft, ChevronRight } from "lucide"
import { createSelect } from "@ui-sdk/remix/select"
import { Icon } from "../../../shared/remix/icon"
import { createCarousel } from "@ui-sdk/remix/carousel"
import { type Handle } from "@remix-run/component"

const photos = [
  { name: "Dunes" },
  { name: "Forest" },
  { name: "Glacier" },
  { name: "Canyon" },
  { name: "Meadow" },
  { name: "Harbor" },
]
const alignments = [
  { value: "start", label: "Start" },
  { value: "center", label: "Center" },
  { value: "end", label: "End" },
]
function Example(handle: Handle) {
  let align: "start" | "center" | "end" = "center"
  function setAlign(next: typeof align) {
    align = next
    update()
  }
  const selectOptions = () =>
    ({
      items: alignments,
      value: align,
      onValueChange: (next) => next && setAlign(next as typeof align),
    }) satisfies NonNullable<Parameters<typeof createSelect>[1]>
  const select = createSelect(handle, {
    ...selectOptions(),
    onChange: () => handle.update(),
  })
  const carouselOptions = () =>
    ({ align, defaultPage: 2 }) satisfies NonNullable<
      Parameters<typeof createCarousel>[1]
    >
  const carousel = createCarousel(handle, {
    ...carouselOptions(),
    onChange: () => handle.update(),
  })
  function update() {
    select.instance.setOptions({ ...selectOptions(), id: select.instance.id })
    carousel.instance.setOptions({
      ...carouselOptions(),
      id: carousel.instance.id,
    })
    handle.update()
  }
  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <div mix={select.mix.label()}>Align</div>
        <button mix={select.mix.trigger()}>
          <span mix={select.mix.value()}>
            {select.value.placeholder
              ? select.state.placeholder
              : select.value.label}
          </span>
          <Icon icon={ChevronDown} />
        </button>
        {select.content().present ? (
          <div mix={select.mix.content()}>
            {alignments.map((option) => (
              <div
                key={option.value}
                mix={select.mix.item({ value: option.value })}
              >
                {option.label}
                {select.itemIndicator({
                  item: select.api.internal.keyOf(option.value),
                }).present ? (
                  <span
                    mix={select.mix.itemIndicator({
                      item: select.api.internal.keyOf(option.value),
                    })}
                  >
                    <Icon icon={Check} />
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        ) : null}
      </div>
      <div aria-label="Photos" mix={carousel.mix.root()}>
        <div data-slot="row">
          <button aria-label="Previous slide" mix={carousel.mix.previous()}>
            <Icon icon={ChevronLeft} />
          </button>
          <div mix={carousel.mix.viewport()}>
            <div mix={carousel.mix.content()}>
              {photos.map((photo) => (
                <div
                  key={photo.name}
                  mix={carousel.mix.item({ id: String(photo.name) })}
                >
                  <div data-slot="tile">{photo.name}</div>
                </div>
              ))}
            </div>
          </div>
          <button aria-label="Next slide" mix={carousel.mix.next()}>
            <Icon icon={ChevronRight} />
          </button>
        </div>
      </div>
    </div>
  )
}

export { Example }
