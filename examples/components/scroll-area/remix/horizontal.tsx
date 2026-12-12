import type { Handle } from "@remix-run/component"
import { createScrollArea } from "@ui-sdk/remix/scroll-area"

const swatches = [
  { name: "Sand", color: "#e6d8bf" },
  { name: "Clay", color: "#c98b6b" },
  { name: "Rust", color: "#a4502f" },
  { name: "Moss", color: "#7d8b5a" },
  { name: "Sage", color: "#b5c2a3" },
  { name: "Fog", color: "#c9d1d6" },
  { name: "Slate", color: "#5b6b78" },
  { name: "Ink", color: "#2b2f36" },
]

function Example(handle: Handle) {
  const area = createScrollArea(handle, { type: "auto" })
  const horizontal = { id: "horizontal", orientation: "horizontal" } as const
  return () => (
    <div mix={area.mix.root()}>
      <div role="region" aria-label="Palette" mix={area.mix.viewport()}>
        <div mix={area.mix.content()}>
          <ul>
            {swatches.map((swatch) => (
              <li key={swatch.name}>
                <div data-slot="swatch" style={{ background: swatch.color }} />
                {swatch.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div mix={area.mix.scrollbar(horizontal)}>
        <div mix={area.mix.thumb(horizontal)} />
      </div>
    </div>
  )
}

export { Example }
