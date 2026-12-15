import { on, type Handle } from "remix/component"
import { createDialog, createDialogController } from "@ui-sdk/remix/dialog"
import { getLog } from "../../../shared/remix/log"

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
  const log = getLog(handle)
  const dialog = createDialog(handle, {
    controller: reminder,
    onOpenChange(open, details) {
      if (!open && details.returnValue === "send") {
        log("Reminder sent")
      }
    },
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
    const content = dialog.content()
    const invoice = content.state.payload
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
                mix={dialog.trigger({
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

        <div mix={dialog.backdrop()} />
        <div mix={content}>
          <div data-slot="stack">
            <h2 mix={dialog.title()}>Remind {invoice?.customer}</h2>
            <p mix={dialog.description()}>
              {invoice?.id} for {invoice?.amount} is due. We'll email the
              billing contact.
            </p>
          </div>
          <div data-slot="row">
            <button mix={dialog.close()}>Cancel</button>
            <button data-variant="solid" mix={dialog.close({ value: "send" })}>
              Send reminder
            </button>
          </div>
        </div>
      </div>
    )
  }
}

export { Example }
