import { on, type Handle } from "@remix-run/component"
import { createDialog, createDialogController } from "@ui-sdk/remix/dialog"
import { useLog } from "../../../shared/remix/log"

type Invoice = {
  id: string
  customer: string
  amount: string
  status: "Paid" | "Due"
}

const invoices: Invoice[] = [
  { id: "INV-001", customer: "Acme", amount: "$250.00", status: "Paid" },
  { id: "INV-002", customer: "Globex", amount: "$150.00", status: "Due" },
  { id: "INV-003", customer: "Initech", amount: "$350.00", status: "Due" },
]

function Example(handle: Handle) {
  const reminder = createDialogController<Invoice, "send">()
  const log = useLog(handle)
  const dialog = createDialog(handle, {
    controller: reminder,
    onOpenChange(open, details) {
      if (!open && details.returnValue === "send") {
        log("Reminder sent")
      }
    },
    onChange: () => handle.update(),
  })

  async function remindFromCode() {
    const { reason, returnValue } = await reminder.open({
      payload: invoices[2],
    })
    log(
      returnValue === "send" ? "Reminder sent from code" : `Closed (${reason})`
    )
  }

  return () => {
    const invoice = dialog.content.payload as Invoice | undefined
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <button type="button" mix={on("click", remindFromCode)}>
            Open from Code
          </button>
        </div>
        <ul data-slot="list">
          {invoices.map((invoice) => (
            <li data-slot="row" key={invoice.id}>
              {invoice.customer}
              <span data-slot="hint">
                {invoice.amount} · {invoice.status}
              </span>
              <button
                mix={dialog.mix.trigger({
                  id: invoice.id,
                  payload: invoice,
                  disabled: invoice.status === "Paid",
                })}
                aria-label={`Remind ${invoice.customer}`}
              >
                Remind
              </button>
            </li>
          ))}
        </ul>

        {dialog.backdrop.present && <div mix={dialog.mix.backdrop()} />}
        {dialog.content.present && (
          <div mix={dialog.mix.content()}>
            <div data-slot="stack">
              <h2 mix={dialog.mix.title()}>Remind {invoice?.customer}</h2>
              <p mix={dialog.mix.description()}>
                {invoice?.id} for {invoice?.amount} is due. We'll email the
                billing contact.
              </p>
            </div>
            <div data-slot="row">
              <button mix={dialog.mix.close()}>Cancel</button>
              <button
                data-variant="solid"
                mix={dialog.mix.close({ value: "send" })}
              >
                Send reminder
              </button>
            </div>
          </div>
        )}
      </div>
    )
  }
}

export { Example }
