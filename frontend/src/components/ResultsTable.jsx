import StatusBadge from './StatusBadge';

export default function ResultsTable({ results }) {
  if (!results || results.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400">
        No test results yet. Add a site and run a test to get started.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Selector</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Duration</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Error</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {results.map((r) => (
            <tr key={r.id} className="hover:bg-gray-50">
              <td className="px-4 py-3 text-sm">
                <span className="inline-flex items-center px-2 py-0.5 rounded bg-gray-100 text-gray-700 text-xs font-medium">
                  {r.element_type}
                </span>
              </td>
              <td className="px-4 py-3 text-sm text-gray-600 max-w-xs truncate font-mono text-xs">
                {r.selector}
              </td>
              <td className="px-4 py-3 text-sm text-gray-600">{r.action}</td>
              <td className="px-4 py-3 text-sm">
                <StatusBadge status={r.status} />
              </td>
              <td className="px-4 py-3 text-sm text-gray-600">{r.duration_ms}ms</td>
              <td className="px-4 py-3 text-sm text-red-600 max-w-sm truncate">
                {r.error || '—'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
