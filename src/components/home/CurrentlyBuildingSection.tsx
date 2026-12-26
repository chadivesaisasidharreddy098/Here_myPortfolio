import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { defaultBuildingItems, type BuildStatus, type BuildingItem } from '../../data/universe';
import { SectionLabel } from './SectionLabel';

const statusCycle: BuildStatus[] = ['Active', 'Experimenting', 'Designing', 'Queued', 'Paused'];
const STORAGE_KEY = 'dru-building-statuses';

export function CurrentlyBuildingSection() {
  const [items, setItems] = useState<BuildingItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Record<string, BuildStatus>;
        return defaultBuildingItems.map((it) =>
          parsed[it.id] && statusCycle.includes(parsed[it.id])
            ? { ...it, status: parsed[it.id] }
            : it
        );
      }
    } catch {
      // ignore storage issues
    }
    return defaultBuildingItems;
  });

  useEffect(() => {
    try {
      const map: Record<string, BuildStatus> = {};
      items.forEach((it) => { map[it.id] = it.status; });
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
    } catch {
      // ignore storage issues
    }
  }, [items]);

  const cycleStatus = (id: string) => {
    setItems((prev) =>
      prev.map((it) => {
        if (it.id !== id) return it;
        const idx = statusCycle.indexOf(it.status);
        return { ...it, status: statusCycle[(idx + 1) % statusCycle.length] };
      })
    );
  };

  const resetStatuses = () => {
    setItems(defaultBuildingItems);
    try { window.localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
  };

  return (
    <section id="building" className="scroll-mt-20 border-t border-rule bg-subtle/45 py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <SectionLabel
          num="07"
          tag="Live Workspace"
          title="Currently Building"
          subtitle="Active builds, experiments, and skills in progress. Click any status badge to cycle it locally in your browser."
        />

        <div className="divide-y divide-rule border-t border-b border-rule">
          {items.map((item) => (
            <div key={item.id} className="grid grid-cols-1 items-center gap-4 py-7 lg:grid-cols-12">
              <div className="lg:col-span-2">
                <span className="font-mono-idx text-xs text-subtle">{item.code}</span>
                <p className="mt-0.5 text-xs text-muted">{item.stream}</p>
              </div>
              <div className="lg:col-span-5">
                <h3 className="font-display text-2xl font-light text-ink sm:text-3xl">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.summary}</p>
              </div>
              <div className="lg:col-span-3">
                <button
                  type="button"
                  onClick={() => cycleStatus(item.id)}
                  data-cursor="CYCLE"
                  title="Click to cycle status manually"
                  className="inline-flex items-center gap-2 rounded-full border border-rule px-3.5 py-1.5 font-mono-idx text-[11px] tracking-[0.14em] uppercase transition-colors hover:border-accent"
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${item.status === 'Active' || item.status === 'Experimenting' ? 'bg-accent dot-pulse' : 'bg-subtle'}`} />
                  <span className="text-ink">{item.status}</span>
                </button>
                <p className="mt-1.5 font-mono-idx text-[10px] text-subtle">{item.updatedLabel}</p>
              </div>
              <div className="flex lg:col-span-2 lg:justify-end">
                {item.link && (
                  <Link
                    to={item.link}
                    className="editorial-underline font-mono-idx text-[11px] tracking-[0.14em] text-ink uppercase hover:text-accent"
                  >
                    <span>Open</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between font-mono-idx text-[10px] text-subtle">
          <span>Status updates save in your browser (localStorage).</span>
          <button type="button" onClick={resetStatuses} className="inline-flex items-center gap-1.5 uppercase transition-colors hover:text-ink">
            <RotateCcw className="h-3 w-3" />
            <span>Reset defaults</span>
          </button>
        </div>
      </div>
    </section>
  );
}
