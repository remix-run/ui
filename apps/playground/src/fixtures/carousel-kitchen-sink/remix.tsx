import { createRoot, type Handle } from "@remix-run/component"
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
  const options = () => ({
    ...variant.options,
    ...(variant.controlled && { page }),
    controller,
    onPageChange(
      next: number,
      details: { cancel: () => void; reason: string; source: string }
    ) {
      if (variant.cancel) {
        return details.cancel()
      }
      if (variant.controlled) {
        page = next
        carousel.instance.setOptions({ ...options(), id: carousel.instance.id })
      }
      env.log(`pageChange ${next} (${details.reason}, ${details.source})`)
    },
    onPlayingChange(playing: boolean, details: { reason: string }) {
      env.log(`playingChange ${playing} (${details.reason})`)
    },
  })
  const carousel = createCarousel(handle, {
    ...options(),
    onChange: () => handle.update(),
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
    return (
      <div class={classes.controls}>
        <button class={classes.step} mix={carousel.mix.previous()}>
          Previous
        </button>
        <button class={classes.step} mix={carousel.mix.next()}>
          Next
        </button>
        {variant.toggle && (
          <button class={classes.toggle} mix={carousel.mix.playToggle()}>
            {carousel.playToggle.playing ? "Stop rotation" : "Start rotation"}
          </button>
        )}
        <div
          class={classes.indicators}
          aria-label="Choose a slide"
          mix={carousel.mix.indicatorGroup()}
        >
          {slides.map((slide) =>
            variant.links ? (
              <a
                key={slide}
                class={classes.indicator}
                href={`#kitchen-${variant.id}-${slide}`}
                aria-label={`Slide ${slide}`}
                mix={carousel.mix.indicator()}
              />
            ) : (
              <button
                key={slide}
                class={classes.indicator}
                aria-label={`Slide ${slide}`}
                mix={carousel.mix.indicator()}
              />
            )
          )}
        </div>
      </div>
    )
  }

  return () => (
    <>
      <div
        class={classes.root}
        aria-label={variant.title}
        mix={carousel.mix.root()}
      >
        <div class={classes.viewport} mix={carousel.mix.viewport()}>
          <div class={classes.content} mix={carousel.mix.content()}>
            {slides.map((slide, index) => (
              <div
                key={slide}
                class={classes.slide}
                style={{ flexBasis: slideBasis(variant, index) }}
                mix={carousel.mix.item()}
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

function mount(root: HTMLElement) {
  kitchenSink(root, "remix", (slot, variant, env) =>
    createRoot(slot).render(<Carousel variant={variant} env={env} />)
  )
}

export { mount }
