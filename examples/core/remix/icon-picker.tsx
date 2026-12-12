import type { Handle } from "@remix-run/component"
import { createPrimitiveFactory } from "@ui-sdk/remix/primitive"
import { Icon } from "../../shared/remix/icon"
import {
  announce,
  createChange,
  createPopup,
  createRovingFocus,
  definePrimitive,
  popupContent,
  popupState,
  popupTrigger,
  selects,
  spatialMove,
  type ChangeDetails,
} from "@ui-sdk/core"
import {
  popoverPreset,
  type PopoverOpenChangeReason,
} from "@ui-sdk/core/popover"
import { fuzzyScore } from "@ui-sdk/core/text-match"
import {
  Bell,
  Book,
  Bug,
  Cake,
  Calendar,
  Camera,
  Cloud,
  Code,
  Coffee,
  Flag,
  Flame,
  FlaskConical,
  Folder,
  Gift,
  Globe,
  Heart,
  House,
  Leaf,
  Lightbulb,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Moon,
  Mountain,
  Music,
  Palette,
  Pencil,
  Pizza,
  Plane,
  Rocket,
  Sparkles,
  Star,
  Sun,
  Target,
  Terminal,
  Trophy,
  Waves,
  Wrench,
  Zap,
  type IconNode,
} from "lucide"

type IconPickerPickReason = "item-press" | "search-enter"

type IconPickerOptions = {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (
    open: boolean,
    details: ChangeDetails<PopoverOpenChangeReason | "item-press">
  ) => void
  value?: string
  defaultValue?: string
  onValueChange?: (
    value: string,
    details: ChangeDetails<IconPickerPickReason>
  ) => void
}

type IconPickerState = ReturnType<typeof popupState> & {
  value: string | null
  query: string
  stop: string | null
  focused: string | null
  hovered: string | null
  highlighted: string | null
}

type IconProps = { value: string }

const iconPicker = definePrimitive({
  name: "icon-picker",
  options: {
    open: "boolean",
    defaultOpen: "boolean",
    onOpenChange: "callback",
    value: "string",
    defaultValue: "string",
    onValueChange: "callback",
  },
  state: (options: IconPickerOptions): IconPickerState => ({
    ...popupState(options),
    value: options.value ?? options.defaultValue ?? null,
    query: "",
    stop: null,
    focused: null,
    hovered: null,
    highlighted: null,
  }),
  sync: (options) => ({
    ...(options.open === undefined ? {} : { open: options.open }),
    ...(options.value === undefined ? {} : { value: options.value }),
  }),
  api: (context) => {
    const { store } = context
    const popup = createPopup(context, { preset: popoverPreset })
    const change = createChange(context)
    let searched = false
    const highlightBest = () =>
      store.set({
        highlighted: store.get().query.trim()
          ? (roving.items()[0]?.key ?? null)
          : null,
      })
    const roving = createRovingFocus<IconPickerState, IconProps>(context, {
      slot: "icon",
      key: "stop",
      move: spatialMove(),
      onItemsChange: () => {
        if (!searched) {
          return
        }
        const items = roving.items()
        highlightBest()
        announce(
          items.length === 0
            ? "No icons found"
            : items.length === 1
              ? "1 icon"
              : `${items.length} icons`
        )
      },
    })

    let wasOpen = store.get().open
    store.subscribe(() => {
      const { open, value } = store.get()
      if (open === wasOpen) {
        return
      }
      wasOpen = open
      if (!open) {
        return
      }
      searched = false
      store.set({ query: "", stop: value, hovered: null, highlighted: null })
    })

    const api = {
      ...popup,
      roving,
      setHovered: (icon: string | null) => store.set({ hovered: icon }),
      setFocused: (icon: string | null) => store.set({ focused: icon }),
      search(query: string) {
        searched = true
        store.set({ query })
        requestAnimationFrame(highlightBest)
      },
      pick(icon: string, reason: IconPickerPickReason, event?: Event) {
        change("value", icon, { reason, event })
        popup.close({ reason: "item-press", event })
      },
      searchKeydown(event: KeyboardEvent) {
        const first = roving.items()[0]
        if (event.key === "ArrowDown" && first) {
          event.preventDefault()
          roving.focus(first.key)
        } else if (event.key === "Enter" && first && store.get().query.trim()) {
          event.preventDefault()
          api.pick(first.key, "search-enter", event)
        }
      },
      iconKeydown(event: KeyboardEvent, el: HTMLElement) {
        const search = context.element("search") as HTMLInputElement | null
        const typing =
          event.key.length === 1 &&
          event.key !== " " &&
          !event.ctrlKey &&
          !event.metaKey &&
          !event.altKey
        if (
          (event.metaKey || event.ctrlKey) &&
          event.key.toLowerCase() === "a"
        ) {
          event.preventDefault()
          search?.focus()
          search?.select()
        } else if (typing) {
          search?.focus()
        } else {
          roving.keydown(event, el)
        }
      },
    }
    return api
  },
  slots: (slot) => ({
    trigger: popupTrigger(slot),
    content: popupContent(slot),
    search: slot({
      attrs: (state) => ({
        type: "search",
        value: state.query,
        autocomplete: "off",
      }),
      on: {
        input: (event, { api }) =>
          api.search((event.target as HTMLInputElement).value),
        keydown: (event, { api }) => api.searchKeydown(event),
      },
    }),
    grid: slot<object, { query: string }>({
      attrs: () => ({ role: "group" }),
      state: (state) => ({ query: state.query }),
      on: { pointerleave: (_event, { api }) => api.setHovered(null) },
    }),
    icon: slot<IconProps>({
      props: { value: "string" },
      selects: selects({ stop: ({ key }) => [key, null] }),
      attrs: (state, part) => ({
        type: "button",
        tabindex: part.api.roving.tabIndex(state, part),
        "aria-pressed": String(state.value === part.key),
        "data-highlighted":
          state.focused === null && state.highlighted === part.key
            ? ""
            : undefined,
      }),
      press: ({ api, key }, event) => api.pick(key, "item-press", event),
      on: {
        keydown: (event, { el, api }) => api.iconKeydown(event, el!),
        pointerenter: (_event, { api, key }) => api.setHovered(key),
        focus: (_event, { api, key }) => api.setFocused(key),
        blur: (_event, { api }) => api.setFocused(null),
      },
      bind: (el, part) => part.api.roving.bind(el, part),
    }),
    preview: slot<object, { active: string | null }>({
      state: (state) => ({
        active:
          state.hovered ?? state.focused ?? state.highlighted ?? state.value,
      }),
    }),
  }),
})

type Entry = { name: string; icon: IconNode; keywords: string }

const icons: Entry[] = [
  { name: "Rocket", icon: Rocket, keywords: "launch ship fast" },
  { name: "Star", icon: Star, keywords: "favorite rating" },
  { name: "Heart", icon: Heart, keywords: "love like" },
  { name: "Flag", icon: Flag, keywords: "goal milestone report" },
  { name: "Zap", icon: Zap, keywords: "lightning fast energy" },
  { name: "Flame", icon: Flame, keywords: "fire hot trending" },
  { name: "Sparkles", icon: Sparkles, keywords: "magic new shiny" },
  { name: "Sun", icon: Sun, keywords: "day light weather" },
  { name: "Moon", icon: Moon, keywords: "night dark sleep" },
  { name: "Cloud", icon: Cloud, keywords: "weather sky upload" },
  { name: "Leaf", icon: Leaf, keywords: "nature plant green" },
  { name: "Mountain", icon: Mountain, keywords: "hike peak outdoors" },
  { name: "Waves", icon: Waves, keywords: "ocean sea water beach" },
  { name: "Coffee", icon: Coffee, keywords: "cafe drink morning break" },
  { name: "Pizza", icon: Pizza, keywords: "food lunch" },
  { name: "Cake", icon: Cake, keywords: "birthday party celebrate" },
  { name: "Gift", icon: Gift, keywords: "present birthday" },
  { name: "Music", icon: Music, keywords: "song audio playlist" },
  { name: "Camera", icon: Camera, keywords: "photo picture" },
  { name: "Book", icon: Book, keywords: "read docs library" },
  { name: "Pencil", icon: Pencil, keywords: "edit write draft" },
  { name: "Palette", icon: Palette, keywords: "design color paint" },
  { name: "Code", icon: Code, keywords: "developer programming" },
  { name: "Terminal", icon: Terminal, keywords: "console command shell" },
  { name: "Bug", icon: Bug, keywords: "issue error insect" },
  {
    name: "Flask",
    icon: FlaskConical,
    keywords: "experiment lab science test",
  },
  { name: "Lightbulb", icon: Lightbulb, keywords: "idea tip" },
  { name: "Wrench", icon: Wrench, keywords: "settings tools fix" },
  { name: "Folder", icon: Folder, keywords: "files directory project" },
  { name: "Mail", icon: Mail, keywords: "email letter" },
  { name: "Message", icon: MessageCircle, keywords: "chat comment bubble" },
  { name: "Bell", icon: Bell, keywords: "notification alert" },
  { name: "Calendar", icon: Calendar, keywords: "date schedule event" },
  { name: "Globe", icon: Globe, keywords: "world web internet" },
  { name: "Pin", icon: MapPin, keywords: "location place map" },
  { name: "Plane", icon: Plane, keywords: "travel flight trip" },
  { name: "House", icon: House, keywords: "home" },
  { name: "Trophy", icon: Trophy, keywords: "win award prize" },
  { name: "Target", icon: Target, keywords: "goal aim focus" },
  { name: "Lock", icon: Lock, keywords: "secure private password" },
]

const byName = new Map(icons.map((entry) => [entry.name, entry]))

function search(query: string) {
  if (!query.trim()) {
    return icons
  }
  return icons
    .map((entry) => ({
      entry,
      score: Math.max(
        fuzzyScore(entry.name, query),
        fuzzyScore(entry.keywords, query) * 0.9
      ),
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ entry }) => entry)
}

const createIconPicker = createPrimitiveFactory(iconPicker)

function Example(handle: Handle) {
  const picker = createIconPicker(handle, { onChange: () => handle.update() })
  return () => {
    const selected = picker.state.value && byName.get(picker.state.value)
    const preview = picker.preview.active && byName.get(picker.preview.active)
    const results = search(picker.grid.query)
    return (
      <div>
        <button mix={picker.mix.trigger()}>
          {selected ? (
            <>
              <Icon icon={selected.icon} />
              {selected.name}
            </>
          ) : (
            "Pick an Icon"
          )}
        </button>
        {picker.state.open && (
          <div
            aria-label="Choose an icon"
            mix={picker.mix.content({ sideOffset: 6 })}
          >
            <input
              aria-label="Search icons"
              placeholder="Search icons…"
              mix={picker.mix.search()}
            />
            <div aria-label="Icons" mix={picker.mix.grid()}>
              {results.map(({ name, icon }) => (
                <button
                  key={name}
                  aria-label={name}
                  mix={picker.mix.icon(name)}
                >
                  <Icon icon={icon} />
                </button>
              ))}
              {results.length === 0 && <p data-slot="hint">No icons found.</p>}
            </div>
            <div mix={picker.mix.preview()}>
              {preview ? (
                <>
                  <Icon icon={preview.icon} />
                  <span>{preview.name}</span>
                </>
              ) : (
                "Pick an icon"
              )}
            </div>
          </div>
        )}
      </div>
    )
  }
}

export { Example }
