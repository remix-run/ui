import type { Handle } from "remix/component"
import { createCombobox } from "@ui-sdk/remix/combobox"

function Search(handle: Handle) {
  const search = createCombobox(handle)
  const group = search.group({ id: "cities" })
  const city = group.item("ny", { label: "New York" })
  const indicator = city.indicator()
  return () => (
    <div mix={group}>
      <div mix={group.label()}>Cities</div>
      <div mix={city}>
        New York
        {indicator.present && <span mix={indicator}>✓</span>}
      </div>
    </div>
  )
}

export { Search }
