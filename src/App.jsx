import { useRef, useState } from 'react'
import {
  Disc3,
  RotateCcw,
  Undo2,
  Sparkles,
} from 'lucide-react'

import SpinnerWheel from './components/SpinnerWheel'
import OptionsPanel from './components/OptionsPanel'
import WinnerModal from './components/WinnerModal'
import HistoryPanel from './components/HistoryPanel'
import { useLocalStorage } from './hooks/useLocalStorage'

const DEFAULT_OPTIONS = [
  'Pizza',
  'Burger',
  'Sushi',
  'Pasta',
  'Ramen',
  'Tacos',
]

export default function App() {
  const [options, setOptions] = useLocalStorage(
    'spinly-options',
    DEFAULT_OPTIONS.map((name, index) => ({
      id: `default-${index}`,
      name,
    }))
  )

  const [elimination, setElimination] = useLocalStorage(
    'spinly-elimination',
    true
  )

  const [history, setHistory] = useLocalStorage(
    'spinly-history',
    []
  )

  const [rotation, setRotation] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const [winner, setWinner] = useState(null)
  const [previousOptions, setPreviousOptions] = useState(null)

  const timerRef = useRef(null)

  function spin() {
    if (spinning || options.length < 2) return

    const selectedIndex = Math.floor(
      Math.random() * options.length
    )

    const selected = options[selectedIndex]
    const slice = 360 / options.length

    // Center the selected slice at the top pointer.
    const target = (
      360 - (selectedIndex + 0.5) * slice
    ) % 360

    const current = ((rotation % 360) + 360) % 360
    const adjustment = (target - current + 360) % 360

    const nextRotation = rotation + 360 * 6 + adjustment

    setPreviousOptions(options)
    setSpinning(true)
    setWinner(null)
    setRotation(nextRotation)

    clearTimeout(timerRef.current)

    timerRef.current = setTimeout(() => {
      setSpinning(false)
      setWinner(selected)

      setHistory(prev => [
        {
          id: crypto.randomUUID(),
          name: selected.name,
          time: new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
        },
        ...prev,
      ].slice(0, 20))

      if (elimination) {
        setOptions(prev =>
          prev.filter(item => item.id !== selected.id)
        )
      }
    }, 5100)
  }

  function undoElimination() {
    if (!previousOptions || spinning) return

    setOptions(previousOptions)
    setPreviousOptions(null)
    setWinner(null)
  }

  function resetWheel() {
    if (spinning) return

    clearTimeout(timerRef.current)
    setOptions(DEFAULT_OPTIONS.map((name, index) => ({
      id: crypto.randomUUID(),
      name,
    })))
    setPreviousOptions(null)
    setWinner(null)
    setRotation(0)
  }

  function shuffleOptions() {
    setOptions(prev =>
      [...prev].sort(() => Math.random() - 0.5)
    )
  }

  function spinAgain() {
    setWinner(null)
    spin()
  }

  const canUndo = Boolean(previousOptions)

  return (
    <main className="app-shell">
      <header className="topbar">
        <a href="/" className="brand">
          <div className="brand-icon">
            <Disc3 size={23} />
          </div>
          spinly<span>.</span>
        </a>

        <div className="topbar-right">
          <span className="status-dot" />
          Your personal randomizer
        </div>
      </header>

      <div className="workspace">
        <section className="wheel-section">
          <div className="section-heading">
            <p className="eyebrow">RANDOM DECISION MAKER</p>
            <h1>Let the wheel decide.</h1>
            <p>
              Add your options, give it a spin, and see what happens.
            </p>
          </div>

          <div className="wheel-container">
            {options.length > 0 ? (
              <SpinnerWheel
                options={options}
                rotation={rotation}
                spinning={spinning}
              />
            ) : (
              <div className="wheel-empty">
                <Disc3 size={55} />
                <strong>Your wheel is empty</strong>
                <span>Add more options to start spinning.</span>
              </div>
            )}
          </div>

          <button
            className="spin-button"
            onClick={spin}
            disabled={spinning || options.length < 2}
          >
            <Sparkles size={19} />
            {spinning ? 'SPINNING...' : 'SPIN THE WHEEL'}
          </button>

          <p className="wheel-hint">
            {options.length} options available
            {options.length < 2 && ' · Add at least 2 to spin'}
          </p>

          <div className="wheel-secondary-actions">
            <button
              onClick={undoElimination}
              disabled={!canUndo || spinning}
            >
              <Undo2 size={16} /> Undo last elimination
            </button>
            <button
              onClick={resetWheel}
              disabled={spinning}
            >
              <RotateCcw size={16} /> Reset wheel
            </button>
          </div>
        </section>

        <aside className="sidebar">
          <OptionsPanel
            options={options}
            setOptions={setOptions}
            elimination={elimination}
            setElimination={setElimination}
            onShuffle={shuffleOptions}
            onReset={resetWheel}
            disabled={spinning}
          />

          <HistoryPanel
            history={history}
            onClear={() => setHistory([])}
          />
        </aside>
      </div>

      <footer className="footer">
        <span>spinly. © 2026</span>
        <span>Sometimes it's better to let randomness decide.</span>
      </footer>

      <WinnerModal
        winner={winner}
        onClose={() => setWinner(null)}
        onSpinAgain={spinAgain}
      />
    </main>
  )
}
