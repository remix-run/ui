import { button } from "@ui-sdk/remix/button"

function Example() {
  return () => (
    <div data-slot="row">
      <a href="#installation" mix={button()}>
        Get Started
      </a>
      <a href="#changelog" mix={button({ disabled: true })}>
        Changelog
      </a>
    </div>
  )
}

export { Example }
