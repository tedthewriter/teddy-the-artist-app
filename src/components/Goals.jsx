import { useState } from 'react'
import Icon from './Icon'

export function FocusGoals({ goals, onOpen }) {
  const focused = goals.filter(goal => goal.is_focus)
  if (!focused.length) return null
  return <section className="go-and-do-section focus-goals" aria-labelledby="focus-goals-heading">
    <h2 id="focus-goals-heading">Focus goals</h2>
    <div className="goals-list">
      {focused.map(goal => <button type="button" className="goal-card goal-open" key={goal.id} onClick={() => onOpen(goal.id)}>
        <span className="goal-card-icon" aria-hidden="true"><Icon name="target" size={22} /></span>
        <span><strong>{goal.title}</strong><span className="goal-hint">View goal and notes</span></span>
      </button>)}
    </div>
  </section>
}

export default function Goals({ onBack, model, initialGoalId }) {
  const [editor, setEditor] = useState(() => initialGoalId ? { ...model.goals.find(g => g.id === initialGoalId), isNew: false } : null)
  const [message, setMessage] = useState('')
  function edit(goal) { setEditor({ ...goal, isNew: false }); setMessage('') }
  async function submit(event) {
    event.preventDefault(); setMessage('')
    try {
      const saved = await model.save(editor, editor.isNew)
      if (saved) { setEditor(null); setMessage('Goal saved.') }
    } catch (error) {
      setMessage(error.message?.startsWith('Enter a goal') || error.message?.startsWith('Please keep')
        ? error.message : 'Your goal could not be saved. Your edits are still here; please try again.')
    }
  }
  return <main className="app-shell library-shell">
    <header className="library-header">
      <button type="button" className="back-button" disabled={model.saving} onClick={onBack}><Icon name="back" size={19} /> Home</button>
    </header>
    <div className="art-library-heading goals-heading">
      <span className="art-library-icon" aria-hidden="true"><Icon name="target" size={27} /></span>
      <p className="eyebrow">Goals</p>
      <h1 className="library-title">What I am working toward.</h1>
      <p className="library-intro">Tap a goal to add notes. Mark a focus goal to keep it on your home screen.</p>
    </div>
    {model.error && <p className="support-note" role="alert">{model.error}</p>}
    {model.loading && <p role="status">Loading goals…</p>}
    {editor ? <form className="goal-editor" onSubmit={submit}>
      <h2>{editor.isNew ? 'Add a goal' : 'Goal and notes'}</h2>
      <label htmlFor="goal-title">Goal</label>
      <input autoFocus id="goal-title" required maxLength={200} value={editor.title || ''} disabled={model.saving}
        onChange={e => setEditor({ ...editor, title: e.target.value })} />
      <label htmlFor="goal-notes">Notes</label>
      <textarea id="goal-notes" rows={8} maxLength={20000} value={editor.notes || ''} disabled={model.saving}
        onChange={e => setEditor({ ...editor, notes: e.target.value })} placeholder="Ideas, next steps, or how it’s going…" />
      <label className="goal-focus-toggle"><input type="checkbox" checked={Boolean(editor.is_focus)} disabled={model.saving}
        onChange={e => setEditor({ ...editor, is_focus: e.target.checked })} /> Make this a focus goal</label>
      <p className="support-note">Focus goals appear on your home screen between Weekly and Options.</p>
      <div className="goal-actions">
        <button className="primary-button" type="submit" disabled={model.saving}>{model.saving ? 'Saving…' : 'Save goal'}</button>
        <button className="soft-button" type="button" disabled={model.saving} onClick={() => { setEditor(null); setMessage('') }}>Cancel</button>
      </div>
    </form> : <>
      <button type="button" className="soft-button goal-add" onClick={() => {
        setEditor({ id: crypto.randomUUID(), title: '', notes: '', is_focus: false, isNew: true }); setMessage('')
      }}>+ Add a new goal</button>
      <section className="goals-list" aria-label="My goals">
        {model.goals.map(goal => <button type="button" className="goal-card goal-open" key={goal.id} onClick={() => edit(goal)}>
          <span className="goal-card-icon" aria-hidden="true"><Icon name="target" size={22} /></span>
          <span><strong>{goal.title}</strong>{goal.is_focus && <span className="goal-focus-badge">Focus goal</span>}
            <span className="goal-hint">{goal.notes ? 'View and edit notes' : 'Add notes'}</span></span>
        </button>)}
      </section>
    </>}
    {message && <p className="support-note" role="status">{message}</p>}
    <p className="support-note">{model.accountSaved ? 'Saved goals and notes are private to your account and available on your other devices.' : 'Preview only. Sign in to save goals across devices.'}</p>
  </main>
}
