import { separator } from "@ui-sdk/remix/separator"

function Example() {
  return () => (
    <nav aria-label="Legal" data-slot="row">
      <a href="#">Privacy</a>
      <div mix={separator({ orientation: "vertical" })} />
      <a href="#">Terms</a>
      <div mix={separator({ orientation: "vertical" })} />
      <a href="#">Cookies</a>
    </nav>
  )
}

export { Example }
