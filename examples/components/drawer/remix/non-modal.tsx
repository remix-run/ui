import { createDrawer } from "@ui-sdk/remix/drawer"
import { on, type Handle } from "@remix-run/component"

const places = [
  { name: "Blue Bottle Coffee", detail: "Coffee · 0.2 mi" },
  { name: "Tartine Bakery", detail: "Bakery · 0.4 mi" },
  { name: "Dolores Park", detail: "Park · 0.5 mi" },
  { name: "Mission Dolores", detail: "Landmark · 0.6 mi" },
  { name: "Ritual Coffee Roasters", detail: "Coffee · 0.7 mi" },
]
function Example(handle: Handle) {
  let destination = places[0].name
  function setDestination(next: typeof destination) {
    destination = next
    update()
  }
  const drawer = createDrawer(handle, {
    snapPoints: [0.2, 0.6],
    modalAbove: 0.2,
    onChange: () => handle.update(),
  })
  function update() {
    handle.update()
  }
  return () => (
    <div data-slot="stack">
      <ul data-slot="list" aria-label="Places">
        {places.map((place) => (
          <li key={place.name}>
            <button
              type="button"
              aria-pressed={destination === place.name}
              mix={on("click", () => {
                setDestination(place.name)
              })}
            >
              {place.name}
              <span data-slot="hint">{place.detail}</span>
            </button>
          </li>
        ))}
      </ul>

      <button mix={drawer.mix.trigger()}>Get Directions</button>
      {drawer.backdrop().present ? <div mix={drawer.mix.backdrop()} /> : null}
      {drawer.content().present ? (
        <div mix={drawer.mix.content()}>
          {
            <>
              <div aria-label="Resize" mix={drawer.mix.handle()} />
              <div data-slot="row">
                <div data-slot="stack">
                  <h2 mix={drawer.mix.title()}>To {destination}</h2>
                  <p mix={drawer.mix.description()}>
                    {drawer.content.interactive
                      ? "12 min walk. Pick another place behind the sheet."
                      : "12 min walk. Drag the sheet down to see the places."}
                  </p>
                </div>
                <button mix={drawer.mix.close()}>Done</button>
              </div>
              <ol data-slot="stack">
                <li>Head north on Valencia St.</li>
                <li>Turn left onto 18th St.</li>
                <li>Arrive at {destination}.</li>
              </ol>
            </>
          }
        </div>
      ) : null}
    </div>
  )
}

export { Example }
