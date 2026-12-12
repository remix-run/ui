import { createRoot, ref, type Handle } from "@remix-run/component"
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
    onPresent: () => handle.update(),
  })

  function scrollbar(orientation: "vertical" | "horizontal") {
    const props = { id: orientation, orientation }
    return (
      <div class={classes.scrollbar} mix={area.mix.scrollbar(props)}>
        <div class={classes.thumb} mix={area.mix.thumb(props)} />
      </div>
    )
  }

  const content = ref((el: HTMLDivElement) => {
    if (!el.childElementCount) {
      fillContent(el, variant)
      variantControls(variant, el, controller, env)
    }
  })

  return () => (
    <div class={rootClass(variant)} mix={area.mix.root()}>
      <div class={viewportClass(variant)} mix={area.mix.viewport()}>
        <div class={classes.content} mix={[area.mix.content(), content]} />
      </div>
      {variant.fade && <div class={fadeTop} style={fadeTopStyle} />}
      {variant.fade && <div class={fadeBottom} style={fadeBottomStyle} />}
      {(scrollbars === "vertical" || scrollbars === "both") &&
        scrollbar("vertical")}
      {(scrollbars === "horizontal" || scrollbars === "both") &&
        scrollbar("horizontal")}
      {scrollbars === "both" && (
        <div class={classes.corner} mix={area.mix.corner()} />
      )}
      {variant.jump && area.scrollToEnd.present && (
        <button class={classes.jump} mix={area.mix.scrollToEnd()}>
          Jump to latest
        </button>
      )}
    </div>
  )
}

function mount(root: HTMLElement) {
  kitchenSink(root, "remix", (slot, variant, env) =>
    createRoot(slot).render(<ScrollArea variant={variant} env={env} />)
  )
}

export { mount }
