import type { Handle } from "remix/component"
import { createAsyncOptions } from "@ui-sdk/remix/async-options"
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
  const results = createAsyncOptions(handle, searchCountries, {
    immediate: true,
  })

  const select = createSelect(handle, {
    items: results.state.items,
    status: results.state.status,
    filter: false,
    placeholder: "Select a country",
    onQueryChange: results.setQuery,
    onLoadMore: results.loadMore,
  })

  return () => {
    select.setOptions({
      items: results.state.items,
      status: results.state.status,
    })
    const value = select.value()
    const empty = select.empty()
    const list = select.list()
    const status = select.status()
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Country</label>
          <button mix={select.trigger()}>
            <span mix={value}>{value.state.label || "Select a country"}</span>
            <Icon icon={ChevronDown} />
          </button>
          <div mix={select.content()}>
            <input
              aria-label="Search countries"
              placeholder="Search countries…"
              mix={select.input()}
            />
            <div mix={empty}>No countries match “{empty.state.query}”.</div>
            <div mix={list}>
              {list.state.items.map((item) => {
                const option = select.item({
                  value: item.value,
                  label: item.label,
                })
                return (
                  <div key={item.value} mix={option}>
                    {item.label}
                    <span mix={option.indicator()}>
                      <Icon icon={Check} />
                    </span>
                  </div>
                )
              })}
            </div>
            <div mix={status}>
              {status.state.loading
                ? "Loading…"
                : status.state.status === "error"
                  ? "Couldn't load countries."
                  : `${status.state.count} shown`}
            </div>
          </div>
        </field.Context>
      </div>
    )
  }
}

export { Example }
