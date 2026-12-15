import { ref, type Handle } from "remix/component"
import { createCarousel } from "@ui-sdk/remix/carousel"
import { ChevronLeft, ChevronRight } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const photos = [
  { name: "Dunes" },
  { name: "Forest" },
  { name: "Glacier" },
  { name: "Canyon" },
  { name: "Meadow" },
  { name: "Harbor" },
]

const nextFocused = () =>
  typeof document !== "undefined" &&
  document.activeElement?.getAttribute("data-slot") === "carousel-next"

function Example(handle: Handle) {
  const carousel = createCarousel(handle)

  return () => {
    const next = carousel.next()
    return (
      <div aria-label="Photos" mix={carousel}>
        <div mix={carousel.viewport()}>
          <div mix={carousel.content()}>
            {photos.map((photo) => {
              const part = { id: photo.name }
              const item = carousel.item(part)
              return (
                <div key={photo.name} mix={item}>
                  <div data-slot="tile">
                    {photo.name}
                    <span data-slot="hint">
                      {item.state.index + 1} / {photos.length}
                      {item.state.active && " · showing"}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
        <div data-slot="row">
          <button mix={carousel.previous()}>
            <Icon icon={ChevronLeft} />
            Previous
          </button>
          {next.state.disabled ? (
            <a
              href="https://example.com/gallery"
              mix={nextFocused() ? ref((link) => link.focus()) : undefined}
            >
              See all photos
            </a>
          ) : (
            <button mix={next}>
              Next
              <Icon icon={ChevronRight} />
            </button>
          )}
        </div>
      </div>
    )
  }
}

export { Example }
