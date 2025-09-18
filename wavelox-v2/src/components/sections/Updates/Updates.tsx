import { updates } from '../../../data/updates'

export default function Updates() {
  return (
    <section id="updates" className="updates container slide-in-right">
      <h2 className="section-title">Latest Updates</h2>
      <div className="updates-list">
        {updates.map((u, i) => (
          <div key={i} className="update-item fade-in">
            <h3>{u.title}</h3>
            <p>{u.date}</p>
            <p>{u.description}</p>
            {u.countdown && (
              <div className="countdown">{u.countdown}</div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

