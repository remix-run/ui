import type { Handle } from "remix/component"
import { createRating, ratingItemValues } from "@ui-sdk/remix/rating"
import { Star } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const rating = createRating(handle, {
    value: 4.2,
    readOnly: true,
    getValueLabel: (value, max) => `Rated ${value} out of ${max}`,
  })
  return () => (
    <div mix={rating}>
      {Array.from({ length: 5 }, (_, at) => {
        const index = at + 1
        return (
          <span key={index} mix={rating.item({ index })}>
            <Icon icon={Star} />
            {ratingItemValues(index, 1).map((value) => (
              <button key={value} mix={rating.radio(String(value))} />
            ))}
          </span>
        )
      })}
    </div>
  )
}

export { Example }
