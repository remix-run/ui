import { createRoot, on, type Handle } from "@remix-run/component"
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
  let syncing = false

  const buildOptions = () => ({
    controller,
    ...options,
    ...(controlled && { page }),
    disabled,
    onPageChange: (
      next: number,
      details: { reason: string; cancel: () => void }
    ) => {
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
    onPageChangeComplete: (next: number) => {
      rested = String(next)
      handle.update()
    },
  })

  const car = createCarousel(handle, {
    ...buildOptions(),
    onChange: () => {
      if (!syncing) {
        handle.update()
      }
    },
  })

  if (disabledMedia) {
    handle.queueTask(() => {
      if (handle.signal.aborted) {
        return
      }
      const onMedia = () => {
        disabled = disabledMedia.matches
        car.instance.setOptions({ ...buildOptions(), id: car.instance.id })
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
    if (controlled) {
      syncing = true
      try {
        car.instance.setOptions({ ...buildOptions(), id: car.instance.id })
      } finally {
        syncing = false
      }
    }
    return (
      <div class="fixture">
        <button>Before</button>
        <div
          class="carousel"
          aria-label={carouselFixture.label}
          style={`--per-view: ${perView}`}
          mix={car.mix.root()}
        >
          {playToggle ? (
            <button class="carousel-toggle" mix={car.mix.playToggle()}>
              {car.playToggle.playing
                ? carouselFixture.stop
                : carouselFixture.start}
            </button>
          ) : null}
          <div class="carousel-viewport" mix={car.mix.viewport()}>
            <div class="carousel-content" mix={car.mix.content()}>
              {carouselFixture.slides.map((slide, index) => (
                <div
                  key={slide.title}
                  class="carousel-slide"
                  mix={car.mix.item()}
                >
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
            <button class="carousel-step" mix={car.mix.previous()}>
              {carouselFixture.previous}
            </button>
            <button class="carousel-step" mix={car.mix.next()}>
              {carouselFixture.next}
            </button>
          </div>
          <div
            class="carousel-controls"
            aria-label={carouselFixture.indicators}
            mix={car.mix.indicatorGroup()}
          >
            {carouselFixture.slides.map((slide, index) => (
              <button
                key={slide.title}
                class="carousel-indicator"
                aria-label={carouselFixture.indicator(index + 1)}
                mix={car.mix.indicator()}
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
        <button mix={car.mix.next()}>Next from outside</button>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
