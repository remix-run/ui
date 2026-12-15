import { Check, ChevronDown, ChevronLeft, ChevronRight } from "lucide"
import { createSelect } from "@ui-sdk/remix/select"
import { Icon } from "../../../shared/remix/icon"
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
const alignments: { value: Align; label: string }[] = [
  { value: "start", label: "Start" },
  { value: "center", label: "Center" },
  { value: "end", label: "End" },
]
type Align = "start" | "center" | "end"

function Example(handle: Handle) {
  let align: Align = "center"

  const select = createSelect(handle, {
    items: alignments,
    value: align,
    onValueChange: (next) => {
      if (next !== null) {
        align = next
        handle.update()
      }
    },
  })

  const carousel = createCarousel(handle, { align, defaultPage: 2 })
  return () => {
    select.setOptions({ value: align })
    carousel.setOptions({ align })
    const value = select.value()
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <div mix={select.label()}>Align</div>
          <button mix={select.trigger()}>
            <span mix={value}>
              {value.state.placeholder
                ? select.state.placeholder
                : value.state.label}
            </span>
            <Icon icon={ChevronDown} />
          </button>
          <div mix={select.content()}>
            {alignments.map((option) => {
              const item = select.item({ value: option.value })
              return (
                <div key={option.value} mix={item}>
                  {option.label}
                  <span mix={item.indicator()}>
                    <Icon icon={Check} />
                  </span>
                </div>
              )
            })}
          </div>
        </div>
        <div aria-label="Photos" mix={carousel}>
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
      </div>
    )
  }
}

export { Example }
