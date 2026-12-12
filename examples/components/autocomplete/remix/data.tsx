import { createAutocomplete } from "@ui-sdk/remix/autocomplete"
import { Fragment, type Handle } from "@remix-run/component"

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
  const autocomplete = createAutocomplete(handle, {
    onChange: () => handle.update(),
  })
  return () => (
    <>
      <div data-slot="stack">
        <label mix={autocomplete.mix.label()}>Fruit</label>
        <input placeholder="e.g. Peach" mix={autocomplete.mix.input()} />
      </div>
      {autocomplete.content().present ? (
        <div mix={autocomplete.mix.content()}>
          <div mix={autocomplete.mix.empty()}>No fruits found.</div>
          <div mix={autocomplete.mix.list()}>
            {fruitGroups.map((group, index) => (
              <Fragment key={group.label}>
                {index > 0 && <div mix={autocomplete.mix.separator()} />}
                <div mix={autocomplete.mix.group({ id: group.label })}>
                  <div
                    mix={autocomplete.mix.groupLabel({
                      id: group.label,
                      group: group.label,
                    })}
                  >
                    {group.label}
                  </div>
                  {group.fruits.map((fruit) => (
                    <div
                      key={fruit}
                      mix={autocomplete.mix.item({
                        group: group.label,
                        value: fruit,
                      })}
                    >
                      {fruit}
                    </div>
                  ))}
                </div>
              </Fragment>
            ))}
          </div>
        </div>
      ) : null}
    </>
  )
}

export { Example }
