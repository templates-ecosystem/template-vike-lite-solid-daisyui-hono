import { createSignal } from 'solid-js'

export const Checkbox = () => {
  const [isChecked, setIsChecked] = createSignal(true)
  return (
    <div>
      Click to change value: <input
        type="checkbox"
        class="checkbox"
        checked={isChecked()}
        onChange={(event) => setIsChecked(event.target.checked)}
      />

      <br />

      The checkbox is: {isChecked() ? 'checked' : 'unchecked'}
    </div>
  )
}
