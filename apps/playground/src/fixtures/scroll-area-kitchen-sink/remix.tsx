import { createRoot, ref, type Handle } from "remix/component"
import {
  createScrollArea,
  createScrollAreaController,
} from "@ui-sdk/remix/scroll-area"
import * as classes from "./classes"
import {
  fadeBottom,
  fadeBottomStyle,
  fadeTop,
  fadeTopStyle,
  kitchenSink,
  rootClass,
  variantControls,
  viewportClass,
  type Env,
} from "./shell"
import { fillContent, type Variant } from "./variants"

function ScrollArea(handle: Handle<{ variant: Variant; env: Env }>) {
  const { variant, env } = handle.props
  const { scrollbars } = variant
  const controller = createScrollAreaController()
  const area = createScrollArea(handle, {
    ...variant.options,
    controller,
  })

  function scrollbar(orientation: "vertical" | "horizontal") {
    const props = { id: orientation, orientation }
    return (
      <div class={classes.scrollbar} mix={area.scrollbar(props)}>
        <div class={classes.thumb} mix={area.thumb(props)} />
      </div>
    )
  }

  const content = ref((el: HTMLDivElement) => {
    if (!el.childElementCount) {
      fillContent(el, variant)
      variantControls(variant, el, controller, env)
    }
  })

  return () => {
    const areaScrollToEnd = area.scrollToEnd()
    return (
      <div class={rootClass(variant)} mix={area.root()}>
        <div class={viewportClass(variant)} mix={area.viewport()}>
          <div class={classes.content} mix={[area.content(), content]} />
        </div>
        {variant.fade && <div class={fadeTop} style={fadeTopStyle} />}
        {variant.fade && <div class={fadeBottom} style={fadeBottomStyle} />}
        {(scrollbars === "vertical" || scrollbars === "both") &&
          scrollbar("vertical")}
        {(scrollbars === "horizontal" || scrollbars === "both") &&
          scrollbar("horizontal")}
        {scrollbars === "both" && (
          <div class={classes.corner} mix={area.corner()} />
        )}
        {variant.jump && areaScrollToEnd.present && (
          <button class={classes.jump} mix={areaScrollToEnd}>
            Jump to latest
          </button>
        )}
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  kitchenSink(root, "remix", (slot, variant, env) =>
    createRoot(slot).render(<ScrollArea variant={variant} env={env} />)
  )
}

export { mount }
