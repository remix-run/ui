import { ref, type Handle } from "@remix-run/component"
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
  const carousel = createCarousel(handle, { onChange: () => handle.update() })

  return () => (
    <div aria-label="Photos" mix={carousel.mix.root()}>
      <div mix={carousel.mix.viewport()}>
        <div mix={carousel.mix.content()}>
          {photos.map((photo) => {
            const part = { id: photo.name }
            const item = carousel.item(part)
            return (
              <div key={photo.name} mix={carousel.mix.item(part)}>
                <div data-slot="tile">
                  {photo.name}
                  <span data-slot="hint">
                    {item.index + 1} / {photos.length}
                    {item.active && " · showing"}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
      <div data-slot="row">
        <button mix={carousel.mix.previous()}>
          <Icon icon={ChevronLeft} />
          Previous
        </button>
        {carousel.next.disabled ? (
          <a
            href="https://example.com/gallery"
            mix={nextFocused() ? ref((link) => link.focus()) : undefined}
          >
            See all photos
          </a>
        ) : (
          <button mix={carousel.mix.next()}>
            Next
            <Icon icon={ChevronRight} />
          </button>
        )}
      </div>
    </div>
  )
}

export { Example }
