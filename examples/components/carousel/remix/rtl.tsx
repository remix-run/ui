import { ChevronLeft, ChevronRight } from "lucide"
import { createCarousel } from "@ui-sdk/remix/carousel"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

const slides = [1, 2, 3, 4, 5]
function Example(handle: Handle) {
  const carousel = createCarousel(handle, { onChange: () => handle.update() })
  return () => (
    <div dir="rtl">
      <div aria-label="مميز" mix={carousel.mix.root()}>
        <div mix={carousel.mix.viewport()}>
          <div mix={carousel.mix.content()}>
            {slides.map((slide) => (
              <div key={slide} mix={carousel.mix.item({ id: String(slide) })}>
                <div data-slot="tile">{slide}</div>
              </div>
            ))}
          </div>
        </div>
        <div data-slot="row">
          <button aria-label="الشريحة السابقة" mix={carousel.mix.previous()}>
            <Icon icon={ChevronLeft} />
          </button>
          <div aria-label="اختر شريحة" mix={carousel.mix.indicatorGroup()}>
            {slides.map((slide) => (
              <button
                key={slide}
                aria-label={`الشريحة ${slide}`}
                mix={carousel.mix.indicator({ id: String(slide), page: slide })}
              />
            ))}
          </div>
          <button aria-label="الشريحة التالية" mix={carousel.mix.next()}>
            <Icon icon={ChevronRight} />
          </button>
        </div>
      </div>
    </div>
  )
}

export { Example }
