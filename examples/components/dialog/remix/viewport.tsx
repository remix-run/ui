import { createDialog } from "@ui-sdk/remix/dialog"
import { type Handle } from "@remix-run/component"

const paragraphs = [
  "These terms govern your use of the service. By creating an account, you agree to them and to the privacy policy that explains how we handle your data.",
  "You're responsible for the content you upload and for keeping your password safe. Tell us right away if you think someone else has used your account.",
  "We may change the service, and these terms, as the product grows. When a change affects you, we'll let you know by email at least 30 days before it takes effect.",
  "You can stop using the service at any time. We'll keep your data for 30 days after you close your account, so you can export it, and then delete it.",
  "The service is provided as is. To the extent the law allows, we aren't liable for indirect damages, lost profits or lost data.",
  "If you have questions about these terms, write to us. We read every message and reply within two working days.",
]
function Example(handle: Handle) {
  const dialog = createDialog(handle, { onChange: () => handle.update() })
  return () => (
    <>
      <button mix={dialog.mix.trigger()}>Read Terms</button>
      {dialog.backdrop().present ? <div mix={dialog.mix.backdrop()} /> : null}
      {dialog.content({ initialFocus: "content" }).present ? (
        <div mix={dialog.mix.viewport()}>
          <div mix={dialog.mix.content({ initialFocus: "content" })}>
            <div data-slot="stack">
              <h2 mix={dialog.mix.title()}>Terms of service</h2>
              <p mix={dialog.mix.description()}>
                Please read before you continue.
              </p>
            </div>
            <div data-slot="scroll">
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div data-slot="row">
              <button mix={dialog.mix.close()}>Decline</button>
              <button
                data-variant="solid"
                mix={dialog.mix.close({ value: "accept" })}
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}

export { Example }
