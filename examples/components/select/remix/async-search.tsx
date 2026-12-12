import type { Handle } from "@remix-run/component"
import { useAsyncOptions } from "@ui-sdk/remix/async-options"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const countryList = [
  { value: "ar", label: "Argentina" },
  { value: "au", label: "Australia" },
  { value: "at", label: "Austria" },
  { value: "be", label: "Belgium" },
  { value: "br", label: "Brazil" },
  { value: "ca", label: "Canada" },
  { value: "cl", label: "Chile" },
  { value: "cn", label: "China" },
  { value: "dk", label: "Denmark" },
  { value: "fi", label: "Finland" },
  { value: "fr", label: "France" },
  { value: "de", label: "Germany" },
  { value: "gr", label: "Greece" },
  { value: "in", label: "India" },
  { value: "ie", label: "Ireland" },
  { value: "it", label: "Italy" },
  { value: "jp", label: "Japan" },
  { value: "mx", label: "Mexico" },
  { value: "nl", label: "Netherlands" },
  { value: "no", label: "Norway" },
  { value: "pt", label: "Portugal" },
  { value: "es", label: "Spain" },
  { value: "se", label: "Sweden" },
  { value: "ch", label: "Switzerland" },
]

function searchCountries(
  query: string,
  { signal, page }: { signal: AbortSignal; page: number }
) {
  return new Promise<{ items: typeof countryList; hasMore: boolean }>(
    (resolve, reject) => {
      const timer = setTimeout(() => {
        const needle = query.trim().toLowerCase()
        const found = countryList.filter((country) =>
          country.label.toLowerCase().includes(needle)
        )
        resolve({
          items: found.slice(page * 6, page * 6 + 6),
          hasMore: found.length > page * 6 + 6,
        })
      }, 400)
      signal.addEventListener("abort", () => {
        clearTimeout(timer)
        reject(signal.reason)
      })
    }
  )
}

function Example(handle: Handle) {
  const field = createField(handle)
  let query = ""
  const results = useAsyncOptions(handle, searchCountries, { immediate: true })
  const options = () => {
    const { items, status } = results.getState()
    return {
      items,
      status,
      query,
      filter: false as const,
      placeholder: "Select a country",
      onQueryChange(next: string) {
        query = next
        results.setQuery(next)
        syncOptions()
      },
      onLoadMore: results.loadMore,
    }
  }
  const select = createSelect(handle, {
    ...options(),
    onChange: () => handle.update(),
  })

  function syncOptions() {
    select.instance.setOptions({ ...options(), id: select.instance.id })
  }

  handle.queueTask(() => {
    const stop = results.subscribe(syncOptions)
    handle.signal.addEventListener("abort", stop, { once: true })
  })

  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Country</label>
      <button mix={[field.mix.control(), select.mix.trigger()]}>
        <span mix={select.mix.value()}>
          {select.value.label || "Select a country"}
        </span>
        <Icon icon={ChevronDown} />
      </button>
      {select.content.present && (
        <div mix={select.mix.content()}>
          <input
            aria-label="Search countries"
            placeholder="Search countries…"
            mix={select.mix.input()}
          />
          {select.empty.present && (
            <div mix={select.mix.empty()}>
              No countries match “{select.empty.query}”.
            </div>
          )}
          <div mix={select.mix.list()}>
            {(select.list.items as typeof countryList).map((item) => (
              <div
                key={item.value}
                mix={select.mix.item({
                  value: item.value,
                  label: item.label,
                })}
              >
                {item.label}
                {select.itemIndicator({
                  id: item.value,
                  item: item.value,
                }).present && (
                  <span
                    mix={select.mix.itemIndicator({
                      id: item.value,
                      item: item.value,
                    })}
                  >
                    <Icon icon={Check} />
                  </span>
                )}
              </div>
            ))}
          </div>
          <div mix={select.mix.status()}>
            {select.status.loading
              ? "Loading…"
              : select.status.status === "error"
                ? "Couldn't load countries."
                : `${select.status.count} shown`}
          </div>
        </div>
      )}
    </div>
  )
}

export { Example }
