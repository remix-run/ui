import { ChevronDown, ChevronUp } from "lucide"
import { createCarousel } from "@ui-sdk/remix/carousel"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

const slides = [1, 2, 3, 4, 5]
function Example(handle: Handle) {
  const carousel = createCarousel(handle, {
    orientation: "vertical",
  })
  return () => (
    <div aria-label="Featured" mix={carousel}>
      <div mix={carousel.viewport()}>
        <div mix={carousel.content()}>
          {slides.map((slide) => (
            <div key={slide} mix={carousel.item({ id: String(slide) })}>
              <div data-slot="tile">{slide}</div>
            </div>
          ))}
        </div>
      </div>
      <div data-slot="row">
        <button aria-label="Previous slide" mix={carousel.previous()}>
          <Icon icon={ChevronUp} />
        </button>
        <button aria-label="Next slide" mix={carousel.next()}>
          <Icon icon={ChevronDown} />
        </button>
      </div>
    </div>
  )
}

export { Example }
