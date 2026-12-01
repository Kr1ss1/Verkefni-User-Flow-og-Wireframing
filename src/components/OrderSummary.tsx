import { formatPrice } from '../data.js';

// compact: ein lína (sætaval) · annars fullt yfirlit með verði (greiðsla)
export default function OrderSummary({ movie, showtime, date, seats = [], total, compact = false }) {
  if (compact) {
    return (
      <div className="c" data-c="OrderSummary">
        <div className="lbl">{movie.title} · {date.long} · {showtime.time}</div>
        <div className="small">{showtime.hall} · {showtime.format}</div>
      </div>
    );
  }
  return (
    <div className="c" data-c="OrderSummary">
      <div className="row" style={{ alignItems: 'flex-start' }}>
        <div className="img x" style={{ width: 40, height: 56 }} />
        <div style={{ flex: 1 }}>
          <div className="lbl">{movie.title}</div>
          <div className="small">{date.long} · {showtime.time} · {showtime.hall}</div>
          <div className="small">Sæti {seats.join(', ')} · {seats.length} {seats.length === 1 ? 'miði' : 'miðar'}</div>
        </div>
      </div>
      <div className="row between" style={{ borderTop: '1px solid var(--line)', marginTop: 4, paddingTop: 4 }}>
        <span className="lbl">Samtals</span>
        <span className="lbl">{formatPrice(total)}</span>
      </div>
    </div>
  );
}
