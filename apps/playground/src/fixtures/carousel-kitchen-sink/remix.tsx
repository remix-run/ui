import { createRoot, type Handle } from "remix/component"
import {
  createCarousel,
  createCarouselController,
} from "@ui-sdk/remix/carousel"
import * as classes from "./classes"
import { kitchenSink, type Env } from "./shell"
import { slideBasis, slideCount, type Variant } from "./variants"

const slides = Array.from({ length: slideCount }, (_, index) => index + 1)

function Carousel(handle: Handle<{ variant: Variant; env: Env }>) {
  const { variant, env } = handle.props
  const controller =
    variant.controller || variant.outside
      ? createCarouselController()
      : undefined
  let page = 1
  const carousel = createCarousel(handle, {
    ...variant.options,
    ...(variant.controlled && { page }),
    controller,
    onPageChange(next, details) {
      if (variant.cancel) {
        return details.cancel()
      }
      if (variant.controlled) {
        page = next
        handle.update()
      }
      env.log(`pageChange ${next} (${details.reason}, ${details.source})`)
    },
    onPlayingChange(playing, details) {
      env.log(`playingChange ${playing} (${details.reason})`)
    },
  })

  if (controller && variant.controller) {
    env.controls([
      ["next()", () => controller.next()],
      ["previous()", () => controller.previous()],
      ["setPage(4)", () => controller.setPage(4)],
      ["play()", () => controller.play()],
      ["pause()", () => controller.pause()],
      ["getPage()", () => controller.getPage()],
      ["getPageCount()", () => controller.getPageCount()],
    ])
  }

  function controls() {
    const playToggle = carousel.playToggle()
    return (
      <div class={classes.controls}>
        <button class={classes.step} mix={carousel.previous()}>
          Previous
        </button>
        <button class={classes.step} mix={carousel.next()}>
          Next
        </button>
        {variant.toggle && (
          <button class={classes.toggle} mix={playToggle}>
            {playToggle.state.playing ? "Stop rotation" : "Start rotation"}
          </button>
        )}
        <div
          class={classes.indicators}
          aria-label="Choose a slide"
          mix={carousel.indicatorGroup()}
        >
          {slides.map((slide) =>
            variant.links ? (
              <a
                key={slide}
                class={classes.indicator}
                href={`#kitchen-${variant.id}-${slide}`}
                aria-label={`Slide ${slide}`}
                mix={carousel.indicator()}
              />
            ) : (
              <button
                key={slide}
                class={classes.indicator}
                aria-label={`Slide ${slide}`}
                mix={carousel.indicator()}
              />
            )
          )}
        </div>
      </div>
    )
  }

  return () => {
    if (variant.controlled) {
      carousel.setOptions({ page })
    }
    return (
      <>
        <div
          class={classes.root}
          aria-label={variant.title}
          mix={carousel.root()}
        >
          <div class={classes.viewport} mix={carousel.viewport()}>
            <div class={classes.content} mix={carousel.content()}>
              {slides.map((slide, index) => (
                <div
                  key={slide}
                  class={classes.slide}
                  style={{ flexBasis: slideBasis(variant, index) }}
                  mix={carousel.item()}
                >
                  {slide}
                </div>
              ))}
            </div>
          </div>
          {!variant.outside && controls()}
        </div>
        {variant.outside && controls()}
      </>
    )
  }
}

function mount(root: HTMLElement) {
  kitchenSink(root, "remix", (slot, variant, env) =>
    createRoot(slot).render(<Carousel variant={variant} env={env} />)
  )
}

export { mount }
