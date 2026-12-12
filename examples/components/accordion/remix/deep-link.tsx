import { ChevronDown } from "lucide"
import { createAccordion } from "@ui-sdk/remix/accordion"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const accordion = createAccordion(handle, {
    hiddenUntilFound: true,
    onChange: () => handle.update(),
  })
  return () => (
    <div>
      <nav data-slot="controls" aria-label="Jump to">
        <a href="#refund-timeline">Jump to the refund timeline</a>
        <a href="#return-label">Print a return label</a>
      </nav>
      <div mix={accordion.mix.root()}>
        <div mix={accordion.mix.item({ value: "returns" })}>
          <h3 mix={accordion.mix.header({ value: "returns" })}>
            <button mix={accordion.mix.trigger({ value: "returns" })}>
              Returns
              <Icon icon={ChevronDown} />
            </button>
          </h3>
          {accordion.panel({ value: "returns" }).present ? (
            <div mix={accordion.mix.panel({ value: "returns" })}>
              <div data-slot="stack">
                <p>
                  Return any unused item in its original packaging within 30
                  days.
                </p>
                <p id="return-label">
                  To print a return label, open the order and choose Return. The
                  label is free.
                </p>
              </div>
            </div>
          ) : null}
        </div>
        <div mix={accordion.mix.item({ value: "refunds" })}>
          <h3 mix={accordion.mix.header({ value: "refunds" })}>
            <button mix={accordion.mix.trigger({ value: "refunds" })}>
              Refunds
              <Icon icon={ChevronDown} />
            </button>
          </h3>
          {accordion.panel({ value: "refunds" }).present ? (
            <div mix={accordion.mix.panel({ value: "refunds" })}>
              <div data-slot="stack">
                <p>Refunds go back to the card you paid with.</p>
                <p id="refund-timeline">
                  Timeline: we inspect the item within 2 days of receiving it,
                  and your bank shows the refund 5 to 7 business days later.
                </p>
              </div>
            </div>
          ) : null}
        </div>
        <div mix={accordion.mix.item({ value: "exchanges" })}>
          <h3 mix={accordion.mix.header({ value: "exchanges" })}>
            <button mix={accordion.mix.trigger({ value: "exchanges" })}>
              Exchanges
              <Icon icon={ChevronDown} />
            </button>
          </h3>
          {accordion.panel({ value: "exchanges" }).present ? (
            <div mix={accordion.mix.panel({ value: "exchanges" })}>
              <div data-slot="stack">
                <p>
                  Start a return, choose Exchange and pick the new size.
                  Shipping both ways is free.
                </p>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export { Example }
