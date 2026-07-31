import { CallApi } from '@/components/CallApi'
import { Checkbox } from '@/components/Checkbox'

function Page() {
  return (
    <>
      <h1>App: Vike Lite + Solid</h1>

      <div class="divider divider-neutral" />

      <Checkbox />

      <div class="divider divider-neutral" />

      <CallApi />
    </>
  )
}

export { Page }
