'use client';

interface BarChartProps {
  data: { label: string; value: number }[];
  height?: number;
}

export function BarChart({ data, height = 300 }: BarChartProps) {
  const maxValue = Math.max(...data.map((d) => d.value));

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6">
      <h3 className="text-sm font-semibold text-slate-900">Processing Speed Comparison</h3>
      <p className="mt-1 text-xs text-slate-500">Average time per provider record (minutes)</p>

      <div className="mt-6 flex items-end justify-around gap-8" style={{ height: `${height}px` }}>
        {data.map((item, index) => {
          const heightPercentage = (item.value / maxValue) * 100;

          return (
            <div key={index} className="flex flex-1 flex-col items-center gap-3">
              <div className="flex w-full flex-col items-center justify-end" style={{ height: '240px' }}>
                <div className="mb-2 text-sm font-semibold text-slate-700">{item.value} min</div>
                <div
                  className="w-full rounded-t-md bg-blue-600 transition-all duration-500 ease-out"
                  style={{ height: `${heightPercentage}%` }}
                />
              </div>
              <div className="text-sm font-medium text-slate-600">{item.label}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
