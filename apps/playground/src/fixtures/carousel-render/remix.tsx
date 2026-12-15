import { createRoot, type Handle } from "remix/component"
import { createCarousel } from "@ui-sdk/remix/carousel"

const slides = ["One", "Two", "Three"]

function Fixture(handle: Handle) {
  let action = ""
  const carousel = createCarousel(handle, {
    onPageChange(page) {
      action = String(page)
    },
  })
  return () => {
    const carouselNext = carousel.next()
    return (
      <div class="fixture">
        <button>Before</button>
        <div class="carousel" aria-label="Photos" mix={carousel.root()}>
          <div class="carousel-viewport" mix={carousel.viewport()}>
            <div mix={carousel.content()}>
              {slides.map((slide) => {
                const carouselItem = carousel.item({ id: slide })
                return (
                  <div
                    key={slide}
                    class={`carousel-slide ${carouselItem.state.active ? "is-active" : "is-inactive"}`}
                    mix={carouselItem}
                  >
                    {slide}
                  </div>
                )
              })}
            </div>
          </div>
          <button mix={carouselNext}>
            {carouselNext.state.disabled ? "No more photos" : "Next photo"}
          </button>
          <div aria-label="Choose a photo" mix={carousel.indicatorGroup()}>
            {slides.map((slide, index) => (
              <a
                key={slide}
                aria-label={`Photo ${index + 1}`}
                href={`#photo-${index + 1}`}
                mix={carousel.indicator({ id: slide })}
              >
                {index + 1}
              </a>
            ))}
          </div>
        </div>
        <button>After</button>
        <output role="status" aria-label="Last action">
          {action}
        </output>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
