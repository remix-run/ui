import { ChevronLeft, ChevronRight } from "lucide"
import { getLog } from "../../../shared/remix/log"
import { createCarousel } from "@ui-sdk/remix/carousel"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

const slides = [1, 2, 3, 4, 5]
function Example(handle: Handle) {
  let page = 1
  const log = getLog(handle)
  const carousel = createCarousel(handle, {
    page,
    onPageChange: (next, details) => {
      page = next
      handle.update()
      log(`Page ${next} (${details.reason})`)
    },
  })
  return () => {
    carousel.setOptions({ page })
    return (
      <div aria-label="Featured" mix={carousel}>
        <div data-slot="row">
          <button aria-label="Previous slide" mix={carousel.previous()}>
            <Icon icon={ChevronLeft} />
          </button>
          <div mix={carousel.viewport()}>
            <div mix={carousel.content()}>
              {slides.map((slide) => (
                <div key={slide} mix={carousel.item({ id: String(slide) })}>
                  <div data-slot="tile">{slide}</div>
                </div>
              ))}
            </div>
          </div>
          <button aria-label="Next slide" mix={carousel.next()}>
            <Icon icon={ChevronRight} />
          </button>
        </div>
      </div>
    )
  }
}

export { Example }
