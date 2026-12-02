import { useEffect, useMemo, useRef, useState } from 'react'
import { supabase } from '../lib/supabase'
import { defaultGoal, goalFields, goalsApi } from '../lib/goals'

export default function useGoals(userId) {
  const api = useMemo(() => userId && supabase ? goalsApi(supabase, userId) : null, [userId])
  const [goals, setGoals] = useState(api ? [] : [defaultGoal])
  const [loading, setLoading] = useState(Boolean(api))
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const revision = useRef(0)
  const busy = useRef(false)
  useEffect(() => {
    let active = true
    let reading = false
    async function refresh() {
      if (!api || reading || busy.current || document.visibilityState === 'hidden') return
      reading = true
      const version = revision.current
      try {
        const data = await api.load()
        if (active && version === revision.current) { setGoals(data); setError('') }
      } catch {
        if (active) setError('Goals could not sync with your account. Check your connection and try again.')
      } finally {
        reading = false
        if (active) setLoading(false)
      }
    }
    refresh()
    const timer = window.setInterval(refresh, 15000)
    window.addEventListener('focus', refresh)
    window.addEventListener('online', refresh)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      active = false; window.clearInterval(timer)
      window.removeEventListener('focus', refresh)
      window.removeEventListener('online', refresh)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [api])
  async function save(draft, isNew) {
    if (busy.current) return null
    busy.current = true; setSaving(true); revision.current += 1
    try {
      const fields = goalFields(draft)
      const result = api ? await api.save(draft.id, fields, isNew) : { ...draft, ...fields }
      setGoals(current => current.some(g => g.id === result.id) ? current.map(g => g.id === result.id ? result : g) : [...current, result])
      setError('')
      return result
    } finally {
      busy.current = false; setSaving(false); revision.current += 1
    }
  }
  return { goals, loading, error, saving, save, accountSaved: Boolean(api) }
}
