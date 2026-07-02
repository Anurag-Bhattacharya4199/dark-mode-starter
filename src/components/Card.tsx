import './Card.css'

export function Card() {
  return (
    <div className="card">
      <h2 className="card__heading">Sample content</h2>
      <p className="card__body">
        This card uses the same theme tokens as the header, so it re-themes
        along with everything else when you flip the toggle.
      </p>
      <button type="button" className="card__button">
        Accent button
      </button>
    </div>
  )
}
