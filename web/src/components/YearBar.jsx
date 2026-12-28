// Year filters and the data table switch, shared by the two chart levels.
export default function YearBar({ years, year, onYear, table, onTable }) {
  return (
    <div className="yearbar">
      {[...years, 'all'].map((y) => (
        <button key={y} type="button" className="pill" aria-pressed={year === y} onClick={() => onYear(y)}>
          {y === 'all' ? 'All years' : y}
        </button>
      ))}
      <button type="button" className="pill yearbar__table" aria-pressed={table} onClick={onTable}>▤ Data table</button>
    </div>
  );
}
