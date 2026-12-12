import { type Handle } from "@remix-run/component"
import { createPrimitiveFactory } from "@ui-sdk/remix/primitive"

import { announce, definePrimitive, prepareAnnouncements } from "@ui-sdk/core"

type SubscribeState = { error: string | null; done: boolean }

const subscribe = definePrimitive({
  name: "subscribe",
  state: (): SubscribeState => ({ error: null, done: false }),
  api: (context) => ({
    submit(event: SubmitEvent, form: HTMLFormElement) {
      event.preventDefault()
      const email = new FormData(form).get("email")?.toString() ?? ""
      if (!email.includes("@")) {
        context.store.set({
          error: "Enter an email address, like ada@example.com.",
        })
        announce("Enter an email address", { priority: "assertive" })
      } else {
        context.store.set({ error: null, done: true })
        announce(`Subscribed ${email}`)
      }
    },
  }),
  slots: (slot) => ({
    root: slot({
      bind: () => prepareAnnouncements(document),
      on: {
        submit: (event, { el, api }) =>
          api.submit(event, el as HTMLFormElement),
      },
    }),
    input: slot({
      attrs: (state) => ({
        name: "email",
        "aria-invalid": state.error ? "true" : undefined,
      }),
    }),
    error: slot<object, { error: string | null }>({
      present: (state) => state.error !== null,
      state: (state) => ({ error: state.error }),
    }),
    done: slot({ present: (state) => state.done }),
  }),
})

const createSubscribe = createPrimitiveFactory(subscribe)

function Example(handle: Handle) {
  const subscription = createSubscribe(handle, {
    onChange: () => handle.update(),
  })
  return () => (
    <form novalidate mix={subscription.mix.root()}>
      <div data-slot="row">
        <input
          aria-label="Email"
          placeholder="Email"
          mix={subscription.mix.input()}
        />
        <button type="submit" data-variant="solid">
          Subscribe
        </button>
      </div>
      {subscription.error.present && (
        <p mix={subscription.mix.error()}>{subscription.error.error}</p>
      )}
      {subscription.done.present && (
        <p mix={subscription.mix.done()}>You're on the list.</p>
      )}
    </form>
  )
}

export { Example, subscribe }
