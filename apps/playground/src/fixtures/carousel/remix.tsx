import { createRoot, on, type Handle } from "remix/component"
import {
  createCarousel,
  createCarouselController,
} from "@ui-sdk/remix/carousel"
import { carouselFixture, carouselOptions } from "tests/fixtures/carousel.ts"

function Fixture(handle: Handle) {
  const controller = createCarouselController()
  let action = ""
  let reason = ""
  let rested = ""
  const { perView, cancel, playToggle, controlled, disabledMedia, options } =
    carouselOptions()
  let page = 1
  let disabled = false

  const car = createCarousel(handle, {
    controller,
    ...options,
    ...(controlled && { page }),
    disabled,
    onPageChange: (next, details) => {
      if (next === cancel) {
        return details.cancel()
      }
      if (controlled) {
        page = next
      }
      action = String(next)
      reason = details.reason
      handle.update()
    },
    onPageChangeComplete: (next) => {
      rested = String(next)
      handle.update()
    },
  })

  if (disabledMedia) {
    handle.queueTask(() => {
      if (handle.signal.aborted) {
        return
      }
      const onMedia = () => {
        disabled = disabledMedia.matches

        handle.update()
      }
      disabledMedia.addEventListener("change", onMedia)
      handle.signal.addEventListener(
        "abort",
        () => disabledMedia.removeEventListener("change", onMedia),
        { once: true }
      )
      if (disabledMedia.matches) {
        onMedia()
      }
    })
  }

  return () => {
    car.setOptions({
      disabled,
      ...(controlled && { page }),
    })
    const carouselPlayToggle = car.playToggle()
    return (
      <div class="fixture">
        <button>Before</button>
        <div
          class="carousel"
          aria-label={carouselFixture.label}
          style={`--per-view: ${perView}`}
          mix={car.root()}
        >
          {playToggle ? (
            <button class="carousel-toggle" mix={carouselPlayToggle}>
              {carouselPlayToggle.state.playing
                ? carouselFixture.stop
                : carouselFixture.start}
            </button>
          ) : null}
          <div class="carousel-viewport" mix={car.viewport()}>
            <div class="carousel-content" mix={car.content()}>
              {carouselFixture.slides.map((slide, index) => (
                <div key={slide.title} class="carousel-slide" mix={car.item()}>
                  <p>{slide.title}</p>
                  <a href={`?product=${index + 1}`}>{slide.link}</a>
                  {index === 2 ? (
                    <label>
                      {" "}
                      {carouselFixture.field} <input />
                    </label>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
          <div class="carousel-controls">
            <button class="carousel-step" mix={car.previous()}>
              {carouselFixture.previous}
            </button>
            <button class="carousel-step" mix={car.next()}>
              {carouselFixture.next}
            </button>
          </div>
          <div
            class="carousel-controls"
            aria-label={carouselFixture.indicators}
            mix={car.indicatorGroup()}
          >
            {carouselFixture.slides.map((slide, index) => (
              <button
                key={slide.title}
                class="carousel-indicator"
                aria-label={carouselFixture.indicator(index + 1)}
                mix={car.indicator()}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </div>
        <button>After</button>
        <output role="status" aria-label="Last action">
          {action}
        </output>
        <output aria-label="Last reason">{reason}</output>
        <output aria-label="Rested on">{rested}</output>
        <button
          mix={on("click", () => {
            controller.setPage(4)
          })}
        >
          Show page 4
        </button>
        {controlled ? (
          <button
            mix={on("click", () => {
              page = 3
              handle.update()
            })}
          >
            Show page 3 by prop
          </button>
        ) : null}
        <button mix={car.next()}>Next from outside</button>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
