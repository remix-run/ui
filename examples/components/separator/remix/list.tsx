import { separator } from "@ui-sdk/remix/separator"

function Example() {
  return () => (
    <div data-slot="stack">
      <dl>
        <dt>Plan</dt>
        <dd>Pro</dd>
      </dl>
      <div mix={separator()} />
      <dl>
        <dt>Seats</dt>
        <dd>8 of 10</dd>
      </dl>
      <div mix={separator()} />
      <dl>
        <dt>Renews</dt>
        <dd>December 1, 2026</dd>
      </dl>
    </div>
  )
}

export { Example }
