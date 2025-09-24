import GPASubjectList from './components/GPASubjectList'
import './App.css'

export default function App() {
  return (
    <main className="min-h-screen p-6 bg-neutral-50 dark:bg-neutral-950">
      <div className="max-w-3xl mx-auto">
        <GPASubjectList />
      </div>
    </main>
  )
}
