const colors = {
  passed: 'bg-green-100 text-green-800',
  failed: 'bg-red-100 text-red-800',
  running: 'bg-yellow-100 text-yellow-800',
  skipped: 'bg-gray-100 text-gray-600',
};

export default function StatusBadge({ status }) {
  const cls = colors[status] || colors.skipped;
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium uppercase ${cls}`}>
      {status}
    </span>
  );
}
