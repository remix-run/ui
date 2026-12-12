import { ChevronLeft, ChevronRight } from "lucide"
import { createCarousel } from "@ui-sdk/remix/carousel"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

const products = [1, 2, 3, 4, 5, 6, 7, 8]
function Example(handle: Handle) {
  const carousel = createCarousel(handle, {
    slidesPerPage: 3,
    onChange: () => handle.update(),
  })
  return () => (
    <div aria-label="Products" mix={carousel.mix.root()}>
      <div data-slot="row">
        <button aria-label="Previous page" mix={carousel.mix.previous()}>
          <Icon icon={ChevronLeft} />
        </button>
        <div mix={carousel.mix.viewport()}>
          <div mix={carousel.mix.content()}>
            {products.map((product) => (
              <div
                key={product}
                mix={carousel.mix.item({ id: String(product) })}
              >
                <div data-slot="tile">{product}</div>
              </div>
            ))}
          </div>
        </div>
        <button aria-label="Next page" mix={carousel.mix.next()}>
          <Icon icon={ChevronRight} />
        </button>
      </div>
      <div data-slot="row">
        <div aria-label="Choose a page" mix={carousel.mix.indicatorGroup()}>
          {Array.from(
            { length: carousel.indicatorGroup.pageCount ?? 3 },
            (_, index) => (
              <button
                key={index}
                aria-label={`Page ${index + 1}`}
                mix={carousel.mix.indicator({
                  id: String(index),
                  page: index + 1,
                })}
              />
            )
          )}
        </div>
      </div>
    </div>
  )
}

export { Example }
