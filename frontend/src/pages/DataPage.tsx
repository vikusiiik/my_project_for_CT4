import { Database } from 'lucide-react';

export function DataPage() {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 p-12 text-center dark:border-slate-700">
      <Database className="mx-auto h-12 w-12 text-slate-400" />
      <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">Раздел данных</h3>
      <p className="mt-2 text-sm text-slate-500 max-w-sm mx-auto">
        Здесь будут отображаться списки и формы сущностей из <code className="text-xs bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded">mockData.ts</code>.
      </p>
    </div>
  );
}