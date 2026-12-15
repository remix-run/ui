import { on, ref, type Handle } from "remix/component"
import { createCarousel } from "@ui-sdk/remix/carousel"

const photos = [
  { name: "Dunes" },
  { name: "Forest" },
  { name: "Glacier" },
  { name: "Canyon" },
  { name: "Meadow" },
  { name: "Harbor" },
]

function Example(handle: Handle) {
  let strip: HTMLDivElement | undefined

  function revealThumbnail(next: number) {
    strip
      ?.querySelectorAll("button")
      [next - 1]?.scrollIntoView({ block: "nearest", inline: "nearest" })
  }
  const carousel = createCarousel(handle, {
    onPageChange: revealThumbnail,
  })
  const thumbnails = createCarousel(handle, {
    dragFree: true,
    slidesPerPage: "auto",
  })

  return () => (
    <div data-slot="stack">
      <div aria-label="Photos" mix={carousel}>
        <div mix={carousel.viewport()}>
          <div mix={carousel.content()}>
            {photos.map((photo) => (
              <div key={photo.name} mix={carousel.item({ id: photo.name })}>
                <div data-slot="tile">{photo.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div
        aria-label="Thumbnails"
        mix={[
          thumbnails,
          ref((node) => {
            strip = node
          }),
        ]}
      >
        <div mix={thumbnails.viewport()}>
          <div mix={thumbnails.content()}>
            {photos.map((photo, index) => (
              <div
                key={photo.name}
                aria-label={photo.name}
                mix={thumbnails.item({ id: photo.name })}
              >
                <button
                  type="button"
                  aria-pressed={carousel.state.page === index + 1}
                  mix={on("click", () => {
                    carousel.api.setPage(index + 1)
                  })}
                >
                  {photo.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export { Example }
