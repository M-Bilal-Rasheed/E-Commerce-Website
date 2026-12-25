import { useCallback, useEffect, useState } from 'react'

// Loads once on arrival. `reload` keeps the old data on screen while it runs.
export const useLoad = (load) => {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')

  const reload = useCallback(async () => {
    try {
      setData(await load())
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }, [load])

  useEffect(() => { reload() }, [reload])

  return { data, setData, error, reload }
}
