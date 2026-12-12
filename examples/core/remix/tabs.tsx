import { type Handle } from "@remix-run/component"
import { createPrimitiveFactory } from "@ui-sdk/remix/primitive"

import {
  createChange,
  createRovingFocus,
  definePrimitive,
  idPart,
  selects,
  type ChangeDetails,
} from "@ui-sdk/core"

type TabsOptions = {
  value?: string
  defaultValue?: string
  onValueChange?: (
    value: string,
    details: ChangeDetails<"item-press" | "list-navigation">
  ) => void
}

type TabsState = { value: string | null; focused: string | null }

type TabProps = { value: string }

const tabs = definePrimitive({
  name: "tabs",
  options: {
    value: "string",
    defaultValue: "string",
    onValueChange: "callback",
  },
  state: (options: TabsOptions) => ({
    value: options.value ?? options.defaultValue ?? null,
    focused: null as string | null,
  }),
  sync: (options) =>
    options.value === undefined ? {} : { value: options.value },
  api: (context) => {
    const change = createChange(context)
    const roving = createRovingFocus<TabsState, TabProps>(context, {
      slot: "tab",
      key: "focused",
      orientation: () => "horizontal",
      loop: () => true,
      remember: false,
      preferred: (tab) => tab.key === context.store.get().value,
      claims: (state, tab) => tab.key === state.value,
    })
    return {
      roving,
      select: (value: string, event?: Event) =>
        change("value", value, { reason: "item-press", event }),
      keydown(event: KeyboardEvent, el: HTMLElement) {
        const moved = roving.keydown(event, el)
        if (moved) {
          change("value", moved.key, { reason: "list-navigation", event })
        }
        return Boolean(moved)
      },
    }
  },
  slots: (slot) => ({
    root: slot({}),
    list: slot({
      attrs: () => ({ role: "tablist", "aria-orientation": "horizontal" }),
    }),
    tab: slot<TabProps>({
      props: { value: "string" },
      selects: selects({
        value: ({ key }) => [key, null],
        focused: ({ key }) => [key, null],
      }),
      attrs: (state, part) => ({
        id: `${part.id}-tab-${idPart(part.key)}`,
        role: "tab",
        type: "button",
        tabindex: part.api.roving.tabIndex(state, part),
        "aria-selected": String(state.value === part.key),
        "aria-controls": `${part.id}-panel-${idPart(part.key)}`,
      }),
      press: ({ api, key }, event) => api.select(key, event),
      on: { keydown: (event, { el, api }) => el && api.keydown(event, el) },
      bind: (el, part) => part.api.roving.bind(el, part),
    }),
    panel: slot<TabProps>({
      props: { value: "string" },
      selects: selects({ value: ({ key }) => [key] }),
      attrs: (state, part) => ({
        id: `${part.id}-panel-${idPart(part.key)}`,
        role: "tabpanel",
        tabindex: "0",
        "aria-labelledby": `${part.id}-tab-${idPart(part.key)}`,
        hidden: state.value === part.key ? undefined : "",
      }),
    }),
  }),
})

const sections = [
  {
    value: "overview",
    label: "Overview",
    text: "Eight of twelve tasks are done.",
  },
  {
    value: "activity",
    label: "Activity",
    text: "The homepage design was approved.",
  },
  {
    value: "files",
    label: "Files",
    text: "Project brief, wireframes and brand assets.",
  },
]

const createTabs = createPrimitiveFactory(tabs)

function Example(handle: Handle) {
  const project = createTabs(handle, {
    defaultValue: "overview",
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={project.mix.root()}>
      <div aria-label="Project" mix={project.mix.list()}>
        {sections.map(({ value, label }) => (
          <button key={value} mix={project.mix.tab(value)}>
            {label}
          </button>
        ))}
      </div>
      {sections.map(
        ({ value, text }) =>
          project.panel({ value }).present && (
            <div key={value} mix={project.mix.panel(value)}>
              {text}
            </div>
          )
      )}
    </div>
  )
}

export { Example, tabs, createTabs }
