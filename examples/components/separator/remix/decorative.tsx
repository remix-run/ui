import { separator } from "@ui-sdk/remix/separator"

function Example() {
  return () => (
    <div data-slot="stack">
      <button type="button" data-variant="solid">
        Sign In with Passkey
      </button>
      <div data-slot="row">
        <div mix={separator({ decorative: true })} />
        <span>or</span>
        <div mix={separator({ decorative: true })} />
      </div>
      <button type="button">Email Me a Link</button>
    </div>
  )
}

export { Example }
