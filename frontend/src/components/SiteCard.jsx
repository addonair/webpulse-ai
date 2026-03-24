import StatusBadge from './StatusBadge';

export default function SiteCard({ site, latestRun, onRunTest, onDelete, isRunning }) {
  return (
    <div className="bg-white rounded-lg shadow border border-gray-200 p-5">
      <div className="flex items-start justify-between">
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-semibold text-gray-900 truncate">{site.name}</h3>
          <p className="text-sm text-gray-500 truncate mt-0.5">{site.url}</p>
        </div>
        {latestRun && <StatusBadge status={latestRun.status} />}
      </div>

      {latestRun && (
        <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
          <div className="bg-gray-50 rounded p-2">
            <div className="font-semibold text-gray-900">{latestRun.total}</div>
            <div className="text-gray-500">Total</div>
          </div>
          <div className="bg-green-50 rounded p-2">
            <div className="font-semibold text-green-700">{latestRun.passed}</div>
            <div className="text-gray-500">Passed</div>
          </div>
          <div className="bg-red-50 rounded p-2">
            <div className="font-semibold text-red-700">{latestRun.failed}</div>
            <div className="text-gray-500">Failed</div>
          </div>
        </div>
      )}

      <div className="mt-4 flex gap-2">
        <button
          onClick={() => onRunTest(site.id)}
          disabled={isRunning}
          className="flex-1 bg-indigo-600 text-white text-sm font-medium py-2 px-3 rounded-md hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          {isRunning ? 'Running...' : 'Run Test'}
        </button>
        <button
          onClick={() => onDelete(site.id)}
          className="text-sm text-red-600 hover:text-red-800 px-3 py-2 rounded-md hover:bg-red-50 transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
