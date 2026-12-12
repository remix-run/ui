import { createRoot, type Handle } from "@remix-run/component"
import { createCarousel } from "@ui-sdk/remix/carousel"

const slides = ["One", "Two", "Three"]

function Fixture(handle: Handle) {
  let action = ""
  const carousel = createCarousel(handle, {
    onChange: () => handle.update(),
    onPageChange(page) {
      action = String(page)
    },
  })
  return () => (
    <div class="fixture">
      <button>Before</button>
      <div class="carousel" aria-label="Photos" mix={carousel.mix.root()}>
        <div class="carousel-viewport" mix={carousel.mix.viewport()}>
          <div mix={carousel.mix.content()}>
            {slides.map((slide) => (
              <div
                key={slide}
                class={`carousel-slide ${carousel.item({ id: slide }).active ? "is-active" : "is-inactive"}`}
                mix={carousel.mix.item({ id: slide })}
              >
                {slide}
              </div>
            ))}
          </div>
        </div>
        <button mix={carousel.mix.next()}>
          {carousel.next.disabled ? "No more photos" : "Next photo"}
        </button>
        <div aria-label="Choose a photo" mix={carousel.mix.indicatorGroup()}>
          {slides.map((slide, index) => (
            <a
              key={slide}
              aria-label={`Photo ${index + 1}`}
              href={`#photo-${index + 1}`}
              mix={carousel.mix.indicator({ id: slide })}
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

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
