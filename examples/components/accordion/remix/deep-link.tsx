import { ChevronDown } from "lucide"
import { createAccordion } from "@ui-sdk/remix/accordion"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const accordion = createAccordion(handle, {
    hiddenUntilFound: true,
  })
  return () => {
    const returns = accordion.item({ value: "returns" })
    const refunds = accordion.item({ value: "refunds" })
    const exchanges = accordion.item({ value: "exchanges" })
    return (
      <div>
        <nav data-slot="controls" aria-label="Jump to">
          <a href="#refund-timeline">Jump to the refund timeline</a>
          <a href="#return-label">Print a return label</a>
        </nav>
        <div mix={accordion}>
          <div mix={returns}>
            <h3 mix={returns.header()}>
              <button mix={returns.trigger()}>
                Returns
                <Icon icon={ChevronDown} />
              </button>
            </h3>
            <div mix={returns.panel()}>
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
          </div>
          <div mix={refunds}>
            <h3 mix={refunds.header()}>
              <button mix={refunds.trigger()}>
                Refunds
                <Icon icon={ChevronDown} />
              </button>
            </h3>
            <div mix={refunds.panel()}>
              <div data-slot="stack">
                <p>Refunds go back to the card you paid with.</p>
                <p id="refund-timeline">
                  Timeline: we inspect the item within 2 days of receiving it,
                  and your bank shows the refund 5 to 7 business days later.
                </p>
              </div>
            </div>
          </div>
          <div mix={exchanges}>
            <h3 mix={exchanges.header()}>
              <button mix={exchanges.trigger()}>
                Exchanges
                <Icon icon={ChevronDown} />
              </button>
            </h3>
            <div mix={exchanges.panel()}>
              <div data-slot="stack">
                <p>
                  Start a return, choose Exchange and pick the new size.
                  Shipping both ways is free.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export { Example }
