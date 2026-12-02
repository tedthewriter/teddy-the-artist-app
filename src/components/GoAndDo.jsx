import Icon from './Icon'
import { ChecklistNote, ChecklistRow, useDailyChecklist } from './DailyChecklist'

// Gospel Library's officially documented app-opening URL scheme.
const gospelLibraryUrl = 'gospellibrary://'
const notesUrl = 'mobilenotes://'
const calendarUrl = 'calshow://'
const optionAppLinks = {
  'Listen to a book on Deseret Bookshelf': 'deseretbookshelf://',
  'Listen to music on Spotify': 'spotify://',
  'Listen to a podcast on Spotify': 'spotify://',
}
// FamilySearch's iOS app-site association includes the exact /tree path.
const familyTreeUrl = 'https://www.familysearch.org/tree'

const ideas = [
  'Take a nap',
  'Get out and do something fun',
  'Listen to your affirmations',
  'Listen to a book on Deseret Bookshelf',
  'Listen to music on Spotify',
  'Listen to a podcast on Spotify',
  'Service',
  'Mountain Mamas',
]

const schedule = {
  daily: ['Plan my day', 'Read scriptures', 'Make art', 'Move', 'Journal', '7 Week CBT workbook', 'Self-love workbook'],
  weekly: ['Go to the temple', 'Do family history work'],
}

export function GoAndDoContents({ userId, onOpenArt, onOpenCbtWorkbook, onOpenSelfLove, afterWeekly }) {
  const checklist = useDailyChecklist(userId, 'go-and-do')
  return <>
      <section className="go-and-do-section" aria-labelledby="schedule-heading">
        <h2 id="schedule-heading">Schedule</h2>
        <p>Gentle anchors to return to during the day and week.</p>
        <h3>Daily</h3>
        <div className="art-ideas">
          {schedule.daily.map(item => (
            <ChecklistRow key={item} title={item} checklist={checklist}
              href={item === 'Plan my day' ? calendarUrl : item === 'Read scriptures' ? gospelLibraryUrl : item === 'Journal' ? notesUrl : undefined}
              onClick={item === 'Make art' ? onOpenArt : item === '7 Week CBT workbook' ? onOpenCbtWorkbook : item === 'Self-love workbook' ? onOpenSelfLove : undefined}>
              <span className="schedule-item-icon" aria-hidden="true"><Icon name={item === 'Plan my day' ? 'calendar' : item === '7 Week CBT workbook' ? 'thought' : item === 'Self-love workbook' ? 'heart' : item === 'Make art' ? 'palette' : item === 'Read scriptures' || item === 'Journal' ? 'journal' : 'check'} size={19} /></span>
            </ChecklistRow>
          ))}
        </div>
        <h3>Weekly</h3>
        <div className="art-ideas">
          {schedule.weekly.map(item => (
            <ChecklistRow key={item} title={item} checklist={checklist} href={item === 'Do family history work' ? familyTreeUrl : undefined}>
              <span className="schedule-item-icon" aria-hidden="true"><Icon name="people" size={19} /></span>
            </ChecklistRow>
          ))}
        </div>
        <p className="support-note">“Do family history work” opens FamilySearch Family Tree. Install the Family Tree app to open it there; your phone may open the website instead depending on its link settings.</p>
        <p className="support-note">“Read scriptures” opens Gospel Library. The Gospel Library app needs to be installed on this phone.</p>
      </section>

      {afterWeekly}

      <section className="go-and-do-section" aria-labelledby="options-heading">
        <h2 id="options-heading">Options</h2>
        <p>Choose one good thing that feels helpful today.</p>
        <div className="art-ideas" aria-label="Go and Do options">
        {ideas.map((idea) => (
          <ChecklistRow key={idea} title={idea} checklist={checklist} href={optionAppLinks[idea]}>
            <img className="go-and-do-icon" src={`${import.meta.env.BASE_URL}images/jenni-thinking-portrait-v2.png`} alt="" />
          </ChecklistRow>
        ))}
        </div>
      </section>
      <ChecklistNote error={checklist.error} />
  </>
}

export default function GoAndDo({ userId, onBack, onOpenArt, onOpenCbtWorkbook, onOpenSelfLove }) {
  return (
    <main className="app-shell library-shell go-and-do-shell">
      <header className="library-header">
        <button className="back-button" onClick={onBack}><Icon name="back" size={19} /> Home</button>
      </header>

      <div className="art-library-heading go-and-do-heading">
        <span className="art-library-icon" aria-hidden="true"><Icon name="sun" size={27} /></span>
        <p className="eyebrow">Go and Do</p>
        <h1 className="library-title">Choose one good thing.</h1>
        <p className="library-intro">Choose what feels helpful today—something that lets you move, rest, connect, or enjoy the day. One small thing counts.</p>
      </div>

      <GoAndDoContents userId={userId} onOpenArt={onOpenArt}
        onOpenCbtWorkbook={onOpenCbtWorkbook} onOpenSelfLove={onOpenSelfLove} />
    </main>
  )
}
