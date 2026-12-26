import { For } from 'solid-js'
import { useData } from 'vike-lite-solid'

import { CallApi } from '@/components/CallApi'
import { Checkbox } from '@/components/Checkbox'

function Page() {
  const [data, setData] = useData<{ doc: string[] }>()
  return (
    <>
      <h1>App: Vike Lite + Solid</h1>

      <button onClick={() => setData({ doc: ["A", "B", "C"] })}>
        Set data to ["A", "B", "C"]
      </button>

      <br />

      <For each={data.doc}>
        {(item) => (
          <div>
            <span>{item}</span>
          </div>
        )}
      </For>

      <div class="divider divider-neutral" />

      <Checkbox />

      <div class="divider divider-neutral" />

      <CallApi />
    </>
  )
}

export { Page }
