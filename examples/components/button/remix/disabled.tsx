import { button } from "@ui-sdk/remix/button"

function Example() {
  return () => <button mix={button({ disabled: true })}>Disabled</button>
}

export { Example }
