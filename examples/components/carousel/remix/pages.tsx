import { ChevronLeft, ChevronRight } from "lucide"
import { createCarousel } from "@ui-sdk/remix/carousel"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

const products = [1, 2, 3, 4, 5, 6, 7, 8]
function Example(handle: Handle) {
  const carousel = createCarousel(handle, {
    slidesPerPage: 3,
  })
  return () => {
    const indicatorGroup = carousel.indicatorGroup()
    return (
      <div aria-label="Products" mix={carousel}>
        <div data-slot="row">
          <button aria-label="Previous page" mix={carousel.previous()}>
            <Icon icon={ChevronLeft} />
          </button>
          <div mix={carousel.viewport()}>
            <div mix={carousel.content()}>
              {products.map((product) => (
                <div key={product} mix={carousel.item({ id: String(product) })}>
                  <div data-slot="tile">{product}</div>
                </div>
              ))}
            </div>
          </div>
          <button aria-label="Next page" mix={carousel.next()}>
            <Icon icon={ChevronRight} />
          </button>
        </div>
        <div data-slot="row">
          <div aria-label="Choose a page" mix={indicatorGroup}>
            {Array.from(
              { length: indicatorGroup.state.pageCount ?? 3 },
              (_, index) => (
                <button
                  key={index}
                  aria-label={`Page ${index + 1}`}
                  mix={carousel.indicator({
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
}

export { Example }
