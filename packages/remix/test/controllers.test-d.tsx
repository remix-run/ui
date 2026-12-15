import { definePrimitive } from "@ui-sdk/core"
import { bindPrimitive } from "../src/primitive"
import type { Handle } from "remix/component"
import { createDialog, createDialogController } from "../src/dialog"
import { createMenu, createMenuController } from "../src/menu"

declare const handle: Handle
type Invoice = { amount: number }
const controller = createDialogController<Invoice, "send">()
const dialog = createDialog(handle, {
  controller,
  onPayloadChange(invoice, details) {
    invoice?.amount.toFixed()
    // @ts-expect-error The controller supplies invoices.
    invoice?.name
    details.cancel()
  },
})
dialog.trigger()
dialog.trigger({ payload: { amount: 42 } })
const content = dialog.content()
content.subscribe(handle)
content.state.payload?.amount.toFixed()
dialog.subscribe(handle)
dialog.part("content").state.payload?.amount.toFixed()
// @ts-expect-error Opening without a payload is allowed.
dialog.content().state.payload.amount
// @ts-expect-error Triggers must supply an invoice.
dialog.trigger({ payload: { name: "test" } })
// @ts-expect-error Nested lookups keep the payload type.
dialog.content().part("trigger", { payload: 1 })
dialog.close()
dialog.close("send")
dialog.close({ value: "send" })
// @ts-expect-error Only send is a valid result.
dialog.close("delete")
// @ts-expect-error Object props use the same result type.
dialog.close({ value: "delete" })

dialog.api.getPayload()?.amount.toFixed()
// @ts-expect-error The imperative API takes the controller's payload.
dialog.api.open({ payload: "wrong" })
// @ts-expect-error The imperative API takes the controller's result.
dialog.api.close({ returnValue: "wrong" })

dialog.setOptions({
  controller,
  modal: true,
  onPayloadChange(invoice) {
    invoice?.amount.toFixed()
    // @ts-expect-error setOptions keeps the controller's payload type.
    invoice?.name
  },
})

const invoices = createMenuController<Invoice>()
const menu = createMenu(handle, { controller: invoices })
menu.contextTrigger({ payload: { amount: 42 } })
menu.content().state.payload?.amount.toFixed()
menu.item("delete")
// @ts-expect-error Context areas take the same payload as triggers.
menu.part("context-trigger", { payload: "invoice" })

const createCustom = bindPrimitive(
  definePrimitive({
    name: "custom",
    options: { onPayloadChange: "callback" },
    state: (_options: { onPayloadChange?: (payload: unknown) => void }) => ({
      payload: "text",
    }),
    api: () => ({}),
    slots: (slot) => ({ root: slot({}) }),
  })
)
createCustom(handle).state.payload.toUpperCase()
// @ts-expect-error A callback alone does not declare a controller.
createCustom(handle, { controller })
