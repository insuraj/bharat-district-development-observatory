// Small accessible SVG bar chart (no chart dependency needed for the MVP).
export default function BarChart({ title, items }) {
  const max = Math.max(100, ...items.map((i) => i.value || 0));
  return (
    <figure className="chart">
      <figcaption>{title}</figcaption>
      {items.map((i) => (
        <div className="bar-row" key={i.label}>
          <span className="bar-label">{i.label}</span>
          {i.value === null || i.value === undefined
            ? <span className="unavailable">Unavailable</span>
            : (<>
                <span className="bar-track"><span className="bar" style={{ width: `${(i.value / max) * 100}%` }} /></span>
                <span className="bar-value">{i.value}%</span>
              </>)}
        </div>
      ))}
    </figure>
  );
}
