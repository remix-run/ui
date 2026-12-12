import { ChevronLeft, ChevronRight } from "lucide"
import { useLog } from "../../../shared/remix/log"
import { createCarousel } from "@ui-sdk/remix/carousel"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

const slides = [1, 2, 3, 4, 5]
function Example(handle: Handle) {
  let page = 1
  function setPage(next: typeof page) {
    page = next
    update()
  }
  const log = useLog(handle)
  const carousel = createCarousel(handle, {
    onPageChange: (next, details) => {
      setPage(next)
      log(`Page ${next} (${details.reason})`)
    },
    onChange: () => handle.update(),
  })
  function update() {
    handle.update()
  }
  return () => (
    <div aria-label="Featured" mix={carousel.mix.root()}>
      <div data-slot="row">
        <button aria-label="Previous slide" mix={carousel.mix.previous()}>
          <Icon icon={ChevronLeft} />
        </button>
        <div mix={carousel.mix.viewport()}>
          <div mix={carousel.mix.content()}>
            {slides.map((slide) => (
              <div key={slide} mix={carousel.mix.item({ id: String(slide) })}>
                <div data-slot="tile">{slide}</div>
              </div>
            ))}
          </div>
        </div>
        <button aria-label="Next slide" mix={carousel.mix.next()}>
          <Icon icon={ChevronRight} />
        </button>
      </div>
    </div>
  )
}

export { Example }
