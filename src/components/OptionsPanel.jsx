
import { useState } from 'react'
import {
  Plus,
  Trash2,
  Shuffle,
  RotateCcw,
  MinusCircle,
} from 'lucide-react'

export default function OptionsPanel({
  options,
  setOptions,
  elimination,
  setElimination,
  onShuffle,
  onReset,
  disabled,
}) {
  const [input, setInput] = useState('')

  function addOption(e) {
    e.preventDefault()
    const names = input
      .split(',')
      .map(name => name.trim())
      .filter(Boolean)

    if (!names.length) return

    setOptions(prev => [
      ...prev,
      ...names.map((name, index) => ({
        id: crypto.randomUUID(),
        name,
      })),
    ])

    setInput('')
  }

  function removeOption(id) {
    setOptions(prev => prev.filter(item => item.id !== id))
  }

  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">CUSTOMIZE</p>
          <h2>Your options</h2>
        </div>
        <span className="count">{options.length} items</span>
      </div>

      <form onSubmit={addOption} className="add-form">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Add names, food, tasks..."
          disabled={disabled}
        />
        <button
          type="submit"
          className="icon-button add-button"
          disabled={disabled}
        >
          <Plus size={19} />
        </button>
      </form>

      <p className="helper">
        Separate multiple options with commas.
      </p>

      <div className="options-list">
        {options.map((option, index) => (
          <div className="option-row" key={option.id}>
            <span className="option-number">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="option-name">{option.name}</span>
            <button
              className="remove-button"
              onClick={() => removeOption(option.id)}
              disabled={disabled}
              aria-label={`Remove ${option.name}`}
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}

        {options.length === 0 && (
          <p className="empty-state">
            No options yet. Add something to get started!
          </p>
        )}
      </div>

      <div className="panel-actions">
        <button onClick={onShuffle} disabled={disabled || options.length < 2}>
          <Shuffle size={15} /> Shuffle
        </button>
        <button onClick={onReset} disabled={disabled}>
          <RotateCcw size={15} /> Reset
        </button>
      </div>

      <div className="elimination-setting">
        <div>
          <MinusCircle size={18} />
          <div>
            <strong>Elimination mode</strong>
            <small>Remove the winner after each spin.</small>
          </div>
        </div>

        <button
          type="button"
          className={`toggle ${elimination ? 'active' : ''}`}
          onClick={() => setElimination(!elimination)}
          disabled={disabled}
          aria-label="Toggle elimination mode"
          aria-pressed={elimination}
        >
          <span />
        </button>
      </div>
    </section>
  )
}
