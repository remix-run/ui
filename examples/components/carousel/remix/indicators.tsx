import { createCarousel } from "@ui-sdk/remix/carousel"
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
  const carousel = createCarousel(handle)
  return () => (
    <div aria-label="Photos" mix={carousel}>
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
      <div aria-label="Choose a photo" mix={carousel.indicatorGroup()}>
        {photos.map((photo, index) => (
          <button
            key={photo.name}
            aria-label={photo.name}
            mix={carousel.indicator({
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
