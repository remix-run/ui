import { createAutocomplete } from "@ui-sdk/remix/autocomplete"
import { Fragment, type Handle } from "remix/component"

const fruitGroups = [
  {
    label: "Tree fruits",
    fruits: ["Apple", "Apricot", "Cherry", "Lemon", "Peach", "Pear"],
  },
  {
    label: "Berries",
    fruits: ["Blackberry", "Blueberry", "Grape", "Strawberry"],
  },
  { label: "Tropical", fruits: ["Avocado", "Banana", "Mango", "Pineapple"] },
]
function Example(handle: Handle) {
  const autocomplete = createAutocomplete(handle)
  return () => (
    <>
      <div data-slot="stack">
        <label mix={autocomplete.label()}>Fruit</label>
        <input placeholder="e.g. Peach" mix={autocomplete.input()} />
      </div>
      <div mix={autocomplete.content()}>
        <div mix={autocomplete.empty()}>No fruits found.</div>
        <div mix={autocomplete.list()}>
          {fruitGroups.map((group, index) => {
            const listGroup = autocomplete.group({ id: group.label })
            return (
              <Fragment key={group.label}>
                {index > 0 && <div mix={autocomplete.separator()} />}
                <div mix={listGroup}>
                  <div mix={listGroup.label()}>{group.label}</div>
                  {group.fruits.map((fruit) => (
                    <div
                      key={fruit}
                      mix={listGroup.item({
                        value: fruit,
                      })}
                    >
                      {fruit}
                    </div>
                  ))}
                </div>
              </Fragment>
            )
          })}
        </div>
      </div>
    </>
  )
}

export { Example }
