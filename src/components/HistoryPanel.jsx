
import { Clock3, Trash2 } from 'lucide-react'

export default function HistoryPanel({ history, onClear }) {
  return (
    <section className="history-panel">
      <div className="history-heading">
        <div>
          <p className="eyebrow">YOUR RESULTS</p>
          <h3>Spin history</h3>
        </div>

        <button
          className="remove-button"
          onClick={onClear}
          disabled={!history.length}
          aria-label="Clear history"
        >
          <Trash2 size={16} />
        </button>
      </div>

      {history.length === 0 ? (
        <p className="empty-state">
          <Clock3 size={17} />
          Your results will appear here.
        </p>
      ) : (
        <div className="history-list">
          {history.map((item, index) => (
            <div className="history-row" key={item.id}>
              <span className="history-index">
                {String(index + 1).padStart(2, '0')}
              </span>
              <strong>{item.name}</strong>
              <small>{item.time}</small>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
