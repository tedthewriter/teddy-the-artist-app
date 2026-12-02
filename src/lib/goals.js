export const defaultGoal = {
  id: 'family-history', title: 'Learn how to do family history',
  notes: 'Build confidence finding, preserving, and connecting family stories.', is_focus: false,
}

export function goalFields(draft) {
  const title = String(draft.title || '').trim()
  const notes = String(draft.notes || '')
  if (!title || title.length > 200) throw new Error('Enter a goal name of up to 200 characters.')
  if (notes.length > 20000) throw new Error('Please keep notes under 20,000 characters.')
  return { title, notes, is_focus: Boolean(draft.is_focus) }
}

export function goalsApi(client, userId) {
  const query = () => client.from('user_goals')
  return {
    async load() {
      const seed = await query().upsert({ user_id: userId, ...defaultGoal }, { onConflict: 'user_id,id', ignoreDuplicates: true })
        .abortSignal(AbortSignal.timeout(15000))
      if (seed.error) throw seed.error
      const { data, error } = await query().select('id,title,notes,is_focus,created_at').eq('user_id', userId).order('created_at').order('id')
        .abortSignal(AbortSignal.timeout(15000))
      if (error) throw error
      return data || []
    },
    async save(id, draft, isNew) {
      const fields = goalFields(draft)
      const operation = isNew
        ? query().upsert({ user_id: userId, id, ...fields }, { onConflict: 'user_id,id' })
        : query().update(fields).eq('user_id', userId).eq('id', id)
      const { data, error } = await operation.select('id,title,notes,is_focus,created_at').single().abortSignal(AbortSignal.timeout(15000))
      if (error) throw error
      return data
    },
  }
}
