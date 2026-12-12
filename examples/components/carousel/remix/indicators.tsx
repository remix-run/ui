import { createCarousel } from "@ui-sdk/remix/carousel"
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
  const carousel = createCarousel(handle, { onChange: () => handle.update() })
  return () => (
    <div aria-label="Photos" mix={carousel.mix.root()}>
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
      <div aria-label="Choose a photo" mix={carousel.mix.indicatorGroup()}>
        {photos.map((photo, index) => (
          <button
            key={photo.name}
            aria-label={photo.name}
            mix={carousel.mix.indicator({
              id: String(photo.name),
              page: index + 1,
            })}
          />
        ))}
      </div>
    </div>
  )
}

export { Example }
