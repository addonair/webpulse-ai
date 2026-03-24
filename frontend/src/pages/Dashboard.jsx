import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSites, useAddSite, useDeleteSite } from '../hooks/useSites';
import { useRunTest } from '../hooks/useTestResults';
import { useSocket } from '../hooks/useSocket';
import AddSiteForm from '../components/AddSiteForm';
import SiteCard from '../components/SiteCard';

export default function Dashboard() {
  const navigate = useNavigate();
  const { data: sites, isLoading } = useSites();
  const addSite = useAddSite();
  const deleteSiteMut = useDeleteSite();
  const runTest = useRunTest();
  const [runningSites, setRunningSites] = useState(new Set());

  // Connect socket for live updates
  useSocket();

  const handleRunTest = async (siteId) => {
    setRunningSites((prev) => new Set(prev).add(siteId));
    try {
      const run = await runTest.mutateAsync(siteId);
      navigate(`/results/${run.id}`);
    } catch {
      // Error handled by React Query
    } finally {
      setRunningSites((prev) => {
        const next = new Set(prev);
        next.delete(siteId);
        return next;
      });
    }
  };

  const handleDelete = (siteId) => {
    deleteSiteMut.mutate(siteId);
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">
          Add a website URL and run autonomous tests on every interactive element.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Add site form */}
        <div className="lg:col-span-1">
          <AddSiteForm onAdd={(data) => addSite.mutate(data)} isLoading={addSite.isPending} />
        </div>

        {/* Sites list */}
        <div className="lg:col-span-2">
          {isLoading ? (
            <div className="text-center py-12 text-gray-400">Loading sites...</div>
          ) : !sites || sites.length === 0 ? (
            <div className="bg-white rounded-lg shadow border border-gray-200 p-12 text-center">
              <div className="text-4xl mb-3">🌐</div>
              <h3 className="text-lg font-medium text-gray-900">No sites yet</h3>
              <p className="text-sm text-gray-500 mt-1">Add your first website URL to start testing.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {sites.map((site) => (
                <SiteCard
                  key={site.id}
                  site={site}
                  latestRun={null}
                  onRunTest={handleRunTest}
                  onDelete={handleDelete}
                  isRunning={runningSites.has(site.id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
