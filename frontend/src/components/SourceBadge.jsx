export default function SourceBadge({ status, period }) {
  return (
    <span className={`badge badge-${status || 'sample'}`} title={period || ''}>
      {status === 'unavailable' ? 'Unavailable — not zero' : 'Prototype sample data'}
    </span>
  );
}
