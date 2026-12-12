import { createDrawer } from "@ui-sdk/remix/drawer"
import { type Handle } from "@remix-run/component"

const places = [
  { name: "Blue Bottle Coffee", detail: "Coffee · 0.2 mi" },
  { name: "Tartine Bakery", detail: "Bakery · 0.4 mi" },
  { name: "Dolores Park", detail: "Park · 0.5 mi" },
  { name: "Mission Dolores", detail: "Landmark · 0.6 mi" },
  { name: "Ritual Coffee Roasters", detail: "Coffee · 0.7 mi" },
  { name: "Bi-Rite Creamery", detail: "Ice cream · 0.7 mi" },
  { name: "Alamo Square", detail: "Park · 1.1 mi" },
  { name: "The Castro Theatre", detail: "Cinema · 1.2 mi" },
  { name: "Ferry Building", detail: "Market · 2.3 mi" },
  { name: "Coit Tower", detail: "Landmark · 2.9 mi" },
  { name: "Golden Gate Park", detail: "Park · 3.0 mi" },
  { name: "Lands End", detail: "Trail · 5.4 mi" },
]
function Example(handle: Handle) {
  const drawer = createDrawer(handle, {
    snapPoints: [0.25, 0.5, 1],
    defaultSnapPoint: 0.5,
    expandOnScroll: true,
    onChange: () => handle.update(),
  })
  return () => (
    <>
      <button mix={drawer.mix.trigger()}>Find a Place</button>
      {drawer.backdrop().present ? <div mix={drawer.mix.backdrop()} /> : null}
      {drawer.content().present ? (
        <div mix={drawer.mix.content()}>
          <div aria-label="Resize" mix={drawer.mix.handle()} />
          <div data-slot="stack">
            <h2 mix={drawer.mix.title()}>Places nearby</h2>
            <p mix={drawer.mix.description()}>
              Drag the drawer, or press the handle, to see more.
            </p>
          </div>
          <div data-slot="scroll">
            <ul data-slot="list">
              {places.map((place) => (
                <li key={place.name}>
                  <div>{place.name}</div>
                  <div data-slot="hint">{place.detail}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </>
  )
}

export { Example }
