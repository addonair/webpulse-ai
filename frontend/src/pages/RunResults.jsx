import { useParams, Link } from 'react-router-dom';
import { useRunResults } from '../hooks/useTestResults';
import StatusBadge from '../components/StatusBadge';
import ResultsTable from '../components/ResultsTable';

export default function RunResults() {
  const { runId } = useParams();
  const { data, isLoading, error } = useRunResults(runId);

  if (isLoading) {
    return <div className="text-center py-12 text-gray-400">Loading results...</div>;
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500">Failed to load results.</p>
        <Link to="/" className="text-indigo-600 text-sm hover:underline mt-2 inline-block">
          Back to Dashboard
        </Link>
      </div>
    );
  }

  const { run, results } = data;

  return (
    <div>
      <div className="mb-6">
        <Link to="/" className="text-sm text-indigo-600 hover:underline">
          &larr; Back to Dashboard
        </Link>
      </div>

      {/* Run summary */}
      <div className="bg-white rounded-lg shadow border border-gray-200 p-5 mb-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Test Run #{run.id}</h1>
            <p className="text-sm text-gray-500 mt-0.5">
              Started: {new Date(run.started_at).toLocaleString()}
              {run.finished_at && ` — Finished: ${new Date(run.finished_at).toLocaleString()}`}
            </p>
          </div>
          <StatusBadge status={run.status} />
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3 text-center">
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="text-2xl font-bold text-gray-900">{run.total}</div>
            <div className="text-xs text-gray-500">Total Tests</div>
          </div>
          <div className="bg-green-50 rounded-lg p-3">
            <div className="text-2xl font-bold text-green-700">{run.passed}</div>
            <div className="text-xs text-gray-500">Passed</div>
          </div>
          <div className="bg-red-50 rounded-lg p-3">
            <div className="text-2xl font-bold text-red-700">{run.failed}</div>
            <div className="text-xs text-gray-500">Failed</div>
          </div>
        </div>
      </div>

      {/* Results table */}
      <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
        <ResultsTable results={results} />
      </div>
    </div>
  );
}
