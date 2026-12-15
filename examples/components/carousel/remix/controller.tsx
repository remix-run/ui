import { on, type Handle } from "remix/component"
import {
  createCarousel,
  createCarouselController,
} from "@ui-sdk/remix/carousel"
import { ChevronLeft, ChevronRight } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const slides = [1, 2, 3, 4, 5]

function Example(handle: Handle) {
  const controller = createCarouselController()
  const carousel = createCarousel(handle, {
    controller,
    drag: false,
  })

  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <button mix={carousel.previous()} aria-label="Previous slide">
          <Icon icon={ChevronLeft} />
        </button>
        <button mix={carousel.next()} aria-label="Next slide">
          <Icon icon={ChevronRight} />
        </button>
        <button
          type="button"
          mix={on("click", () => {
            controller.setPage(5)
          })}
        >
          Show the Last Slide
        </button>
      </div>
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
      </div>
    </div>
  )
}

export { Example }
