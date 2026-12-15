import { ChevronLeft, ChevronRight } from "lucide"
import { getLog } from "../../../shared/remix/log"
import { createCarousel } from "@ui-sdk/remix/carousel"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

const photos = [
  { name: "Dunes" },
  { name: "Forest" },
  { name: "Glacier" },
  { name: "Canyon" },
  { name: "Meadow" },
  { name: "Harbor" },
]
function Example(handle: Handle) {
  const log = getLog(handle)
  const carousel = createCarousel(handle, {
    defaultPlaying: true,
    interval: 4000,
    onPlayingChange: (playing, details) =>
      log(`${playing ? "Playing" : "Stopped"} (${details.reason})`),
  })
  return () => {
    const playToggle = carousel.playToggle()
    return (
      <div aria-label="Photos" mix={carousel}>
        <div data-slot="controls">
          <button mix={playToggle}>
            {playToggle.state.playing ? "Pause" : "Play"}
          </button>
        </div>
        <div data-slot="row">
          <button aria-label="Previous slide" mix={carousel.previous()}>
            <Icon icon={ChevronLeft} />
          </button>
          <div mix={carousel.viewport()}>
            <div mix={carousel.content()}>
              {photos.map((photo) => (
                <div
                  key={photo.name}
                  mix={carousel.item({ id: String(photo.name) })}
                >
                  <div data-slot="tile">{photo.name}</div>
                </div>
              ))}
            </div>
          </div>
          <button aria-label="Next slide" mix={carousel.next()}>
            <Icon icon={ChevronRight} />
          </button>
        </div>
      </div>
    )
  }
}

export { Example }
