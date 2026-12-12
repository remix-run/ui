import { ChevronLeft, ChevronRight } from "lucide"
import { useLog } from "../../../shared/remix/log"
import { createCarousel } from "@ui-sdk/remix/carousel"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

const photos = [
  { name: "Dunes" },
  { name: "Forest" },
  { name: "Glacier" },
  { name: "Canyon" },
  { name: "Meadow" },
  { name: "Harbor" },
]
function Example(handle: Handle) {
  const log = useLog(handle)
  const carousel = createCarousel(handle, {
    defaultPlaying: true,
    interval: 4000,
    onPlayingChange: (playing, details) =>
      log(`${playing ? "Playing" : "Stopped"} (${details.reason})`),
    onChange: () => handle.update(),
  })
  return () => (
    <div aria-label="Photos" mix={carousel.mix.root()}>
      <div data-slot="controls">
        <button mix={carousel.mix.playToggle()}>
          {carousel.playToggle.playing ? "Pause" : "Play"}
        </button>
      </div>
      <div data-slot="row">
        <button aria-label="Previous slide" mix={carousel.mix.previous()}>
          <Icon icon={ChevronLeft} />
        </button>
        <div mix={carousel.mix.viewport()}>
          <div mix={carousel.mix.content()}>
            {photos.map((photo) => (
              <div
                key={photo.name}
                mix={carousel.mix.item({ id: String(photo.name) })}
              >
                <div data-slot="tile">{photo.name}</div>
              </div>
            ))}
          </div>
        </div>
        <button aria-label="Next slide" mix={carousel.mix.next()}>
          <Icon icon={ChevronRight} />
        </button>
      </div>
    </div>
  )
}

export { Example }
