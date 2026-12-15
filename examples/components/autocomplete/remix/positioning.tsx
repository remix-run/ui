import { createAutocomplete } from "@ui-sdk/remix/autocomplete"
import { Portal, ref, type Handle } from "remix/component"

const fruits = [
  "Apple",
  "Apricot",
  "Avocado",
  "Banana",
  "Blackberry",
  "Blueberry",
]

function Example(handle: Handle) {
  const autocomplete = createAutocomplete(handle, {
    modal: "pointer",
  })
  let container: HTMLDivElement | undefined
  const destination = ref((element: HTMLDivElement) => {
    container = element
    handle.update()
  })
  const placement = {
    side: "top",
    align: "end",
    sideOffset: 10,
    alignOffset: -4,
    collisionPadding: 8,
    keepMounted: true,
  } as const

  return () => {
    const content = autocomplete.content(placement)
    return (
      <div data-slot="card" mix={[destination, autocomplete.anchor()]}>
        <div data-slot="stack">
          <label mix={autocomplete.label()}>Fruit</label>
          <input mix={autocomplete.input()} />
        </div>
        {container && content.present && (
          <Portal container={container}>
            <div mix={content}>
              <div mix={autocomplete.empty()}>No fruits found.</div>
              <div mix={autocomplete.list()}>
                {fruits.map((fruit) => (
                  <div key={fruit} mix={autocomplete.item({ value: fruit })}>
                    {fruit}
                  </div>
                ))}
              </div>
            </div>
          </Portal>
        )}
      </div>
    )
  }
}

export { Example }
