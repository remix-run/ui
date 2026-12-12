import { createAutocomplete } from "@ui-sdk/remix/autocomplete"
import { Portal, ref, type Handle } from "@remix-run/component"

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
    onChange: () => handle.update(),
  })
  let container: HTMLDivElement | undefined
  const destination = ref((element: HTMLDivElement) => {
    container = element
    handle.update()
  })
  const anchor = `${handle.id}-fruit`
  const placement = {
    anchor: `[id="${anchor}"]`,
    side: "top",
    align: "end",
    sideOffset: 10,
    alignOffset: -4,
    collisionPadding: 8,
    keepMounted: true,
  } as const

  return () => (
    <div id={anchor} data-slot="card" mix={destination}>
      <div data-slot="stack">
        <label mix={autocomplete.mix.label()}>Fruit</label>
        <input mix={autocomplete.mix.input()} />
      </div>
      {container && autocomplete.content(placement).present && (
        <Portal container={container}>
          <div mix={autocomplete.mix.content(placement)}>
            <div mix={autocomplete.mix.empty()}>No fruits found.</div>
            <div mix={autocomplete.mix.list()}>
              {fruits.map((fruit) => (
                <div key={fruit} mix={autocomplete.mix.item({ value: fruit })}>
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

export { Example }
