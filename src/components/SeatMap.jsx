import Seat from './Seat.jsx';

export default function SeatMap({ layout, takenSeats, selectedSeats, onToggleSeat }) {
  const statusOf = (id) =>
    takenSeats.includes(id) ? 'taken' : selectedSeats.includes(id) ? 'selected' : 'free';

  return (
    <div className="c" data-c="SeatMap">
      <div className="screen-bar">TJALD</div>
      <div className="seats" style={{ gridTemplateColumns: `repeat(${layout.seatsPerRow}, 1fr)` }}>
        {layout.rows.flatMap((row) =>
          Array.from({ length: layout.seatsPerRow }, (_, i) => {
            const id = `${row}${i + 1}`;
            return <Seat key={id} id={id} status={statusOf(id)} onClick={onToggleSeat} />;
          })
        )}
      </div>
      <div className="legend">
        <span><i />Laust</span>
        <span><i style={{ background: '#bbb', borderColor: '#bbb' }} />Frátekið</span>
        <span><i style={{ background: '#222' }} />Þitt val</span>
      </div>
    </div>
  );
}
