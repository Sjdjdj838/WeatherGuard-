import { CloudSun, RefreshCw } from 'lucide-react';
import clsx from 'clsx';
import { useAlerts, useTriggerWeatherCheck } from '../hooks/useWeather';
import { Button } from './Button';

interface AlertsPanelProps {
  enabled: boolean;
}

export function AlertsPanel({ enabled }: AlertsPanelProps) {
  const alerts = useAlerts(enabled);
  const trigger = useTriggerWeatherCheck();

  return (
    <section className="rounded-lg border border-field bg-white">
      <div className="flex flex-col gap-3 border-b border-field px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-ink">Weather alerts</h2>
          <p className="mt-1 text-sm text-storm">Recent simulated alerts for approved users.</p>
        </div>
        <Button
          disabled={trigger.isPending}
          icon={<RefreshCw className={clsx(trigger.isPending && 'animate-spin')} size={16} />}
          onClick={() => trigger.mutate()}
        >
          Run weather check
        </Button>
      </div>

      <div className="grid gap-3 p-5">
        {alerts.data?.map((alert) => (
          <article className="rounded-md border border-field p-4" key={alert.id}>
            <div className="flex items-start gap-3">
              <span className="mt-1 rounded-md bg-mist p-2 text-signal">
                <CloudSun size={18} />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold text-ink">{alert.condition}</h3>
                  <span
                    className={clsx(
                      'rounded-full px-2 py-0.5 text-xs font-semibold uppercase',
                      alert.severity === 'warning' && 'bg-red-50 text-danger',
                      alert.severity === 'watch' && 'bg-amber-50 text-amber',
                      alert.severity === 'info' && 'bg-teal-50 text-signal',
                    )}
                  >
                    {alert.severity}
                  </span>
                </div>
                <p className="mt-1 text-sm text-storm">{alert.message}</p>
                <p className="mt-2 text-xs text-storm">
                  {alert.user.email} - {new Date(alert.createdAt).toLocaleString()}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      {alerts.isLoading && <p className="px-5 pb-5 text-sm text-storm">Loading alerts...</p>}
      {alerts.isError && <p className="px-5 pb-5 text-sm font-medium text-danger">{alerts.error.message}</p>}
      {alerts.data?.length === 0 && <p className="px-5 pb-5 text-sm text-storm">No alerts generated yet.</p>}
    </section>
  );
}
