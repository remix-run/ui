import { on, ref, type Handle } from "remix/component"
import {
  createAccordion,
  createAccordionController,
} from "@ui-sdk/remix/accordion"
import { ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const weeks = [
  {
    value: "week-1",
    label: "Week 1: Foundations",
    content:
      "Set up your editor, meet the command line and write your first script.",
  },
  {
    value: "week-2",
    label: "Week 2: Data and types",
    content:
      "Strings, numbers, lists and objects, and how to tell them apart when a program runs.",
  },
  {
    value: "week-3",
    label: "Week 3: Control flow",
    content:
      "Conditions, loops and functions. The project this week is a small text adventure.",
  },
  {
    value: "week-4",
    label: "Week 4: Working with files",
    content:
      "Read and write files, parse CSV and JSON, and handle the errors that come with them.",
  },
  {
    value: "week-5",
    label: "Week 5: Final project",
    content:
      "Build a tool you'll use yourself, then present it to the group in a five-minute demo.",
  },
]

function Example(handle: Handle) {
  const syllabus = createAccordionController()
  const accordion = createAccordion(handle, {
    multiple: true,
    controller: syllabus,
  })

  return () => (
    <div>
      <div data-slot="controls">
        <button
          type="button"
          mix={on("click", () => {
            syllabus.openAll()
          })}
        >
          Expand all
        </button>
        <button
          type="button"
          mix={on("click", () => {
            syllabus.closeAll()
          })}
        >
          Collapse all
        </button>
      </div>
      <div data-slot="scroll">
        <div mix={accordion}>
          {weeks.map((week) => (
            <Week key={week.value} week={week} accordion={accordion} />
          ))}
        </div>
      </div>
    </div>
  )
}

function Week(
  handle: Handle<{
    week: (typeof weeks)[number]
    accordion: ReturnType<typeof createAccordion>
  }>
) {
  let element: HTMLDivElement | undefined
  let pressed = false

  return () => {
    const { week, accordion } = handle.props
    const item = accordion.item(week.value, {
      onOpenChange(open, details) {
        pressed = open && details.reason === "trigger-press"
      },
      onOpenChangeComplete(open) {
        if (open && pressed) {
          element?.scrollIntoView({ block: "nearest", behavior: "smooth" })
        }
      },
    })
    return (
      <div
        mix={[
          ref((node) => {
            element = node
          }),
          item,
        ]}
      >
        <h3 mix={item.header()}>
          <button mix={item.trigger()}>
            {week.label}
            <Icon icon={ChevronDown} />
          </button>
        </h3>
        <div mix={item.panel()}>{week.content}</div>
      </div>
    )
  }
}

export { Example }
