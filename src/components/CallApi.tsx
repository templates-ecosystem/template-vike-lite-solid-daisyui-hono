import { createSignal } from 'solid-js'

import { apiCall } from './utils/fetch'

export const CallApi = () => {
  const [username, setUsername] = createSignal<string>()
  const [userId, setUserId] = createSignal<string>()
  const [updatedUsername, setUpdatedUsername] = createSignal<string>()
  const [updatedUserId, setUpdatedUserId] = createSignal<string>()
  return (
    <div>
      <button class="btn btn-md" onClick={async () => {
        const { id, name } = await apiCall('/api/userRetrieve')
        setUsername(name)
        setUserId(id)
      }}>
        Click to call API /userRetrieve and show result
      </button>

      {userId() && (
        <ul class="list">
          <li class="list-row">User ID: {userId()}</li>
          <li class="list-row">User name: {username()}</li>
        </ul>
      )}

      <div class="divider divider-neutral" />

      <button class="btn btn-md" onClick={async () => {
        const { id, name } = await apiCall('/api/userUpdate', { id: 'updated-1', name: 'updated-newUsername' })
        setUpdatedUsername(name)
        setUpdatedUserId(id)
      }}>
        Click to call API /userUpdate and show result
      </button>

      {updatedUserId() && (
        <ul class="list">
          <li class="list-row">User ID: {updatedUserId()}</li>
          <li class="list-row">User name: {updatedUsername()}</li>
        </ul>
      )}
    </div>
  )
}
