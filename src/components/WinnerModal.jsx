
import { Trophy, X, RotateCcw } from 'lucide-react'

export default function WinnerModal({ winner, onClose, onSpinAgain }) {
  if (!winner) return null

  return (
    <div className="modal-overlay">
      <div className="winner-modal">
        <button className="modal-close" onClick={onClose}>
          <X size={20} />
        </button>

        <div className="trophy-icon">
          <Trophy size={30} />
        </div>

        <p className="eyebrow">THE WHEEL HAS DECIDED</p>
        <h2>And the winner is...</h2>

        <div className="winner-name">{winner.name}</div>

        <p className="winner-caption">
          Randomly selected by Spinly.
        </p>

        <button className="primary-button" onClick={onSpinAgain}>
          <RotateCcw size={17} />
          Spin again
        </button>

        <button className="text-button" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  )
}
