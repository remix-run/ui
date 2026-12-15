import { ChevronLeft, ChevronRight } from "lucide"
import { createCarousel } from "@ui-sdk/remix/carousel"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

const slides = [1, 2, 3, 4, 5]
function Example(handle: Handle) {
  const carousel = createCarousel(handle)
  return () => (
    <div dir="rtl">
      <div aria-label="مميز" mix={carousel}>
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
          <button aria-label="الشريحة السابقة" mix={carousel.previous()}>
            <Icon icon={ChevronLeft} />
          </button>
          <div aria-label="اختر شريحة" mix={carousel.indicatorGroup()}>
            {slides.map((slide) => (
              <button
                key={slide}
                aria-label={`الشريحة ${slide}`}
                mix={carousel.indicator({ page: slide })}
              />
            ))}
          </div>
          <button aria-label="الشريحة التالية" mix={carousel.next()}>
            <Icon icon={ChevronRight} />
          </button>
        </div>
      </div>
    </div>
  )
}

export { Example }
