import { on, ref, type Handle } from "@remix-run/component"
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
    onChange: () => handle.update(),
  })
  const thumbnails = createCarousel(handle, {
    dragFree: true,
    slidesPerPage: "auto",
    onChange: () => handle.update(),
  })

  return () => (
    <div data-slot="stack">
      <div aria-label="Photos" mix={carousel.mix.root()}>
        <div mix={carousel.mix.viewport()}>
          <div mix={carousel.mix.content()}>
            {photos.map((photo) => (
              <div key={photo.name} mix={carousel.mix.item({ id: photo.name })}>
                <div data-slot="tile">{photo.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div
        aria-label="Thumbnails"
        mix={[
          thumbnails.mix.root(),
          ref((node) => {
            strip = node
          }),
        ]}
      >
        <div mix={thumbnails.mix.viewport()}>
          <div mix={thumbnails.mix.content()}>
            {photos.map((photo, index) => (
              <div
                key={photo.name}
                aria-label={photo.name}
                mix={thumbnails.mix.item({ id: photo.name })}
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
