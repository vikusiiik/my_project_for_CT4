import type { ProductionStage } from '../types';
import { Calendar, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

interface GanttChartProps {
  stages: ProductionStage[];
}

export function GanttChart({ stages }: GanttChartProps) {
  // Определяем границы временной шкалы на основе плановых дат
  const dates = stages.flatMap((s) => [
    new Date(s.planStartDate).getTime(),
    new Date(s.planEndDate).getTime(),
  ]);
  const minTime = Math.min(...dates);
  const maxTime = Math.max(...dates);
  const totalDuration = maxTime - minTime || 1;

  const getPositionPercent = (dateStr: string) => {
    const time = new Date(dateStr).getTime();
    const clamped = Math.max(minTime, Math.min(maxTime, time));
    return ((clamped - minTime) / totalDuration) * 100;
  };

  const getStageColor = (stage: ProductionStage) => {
    if (stage.status === 'completed') return 'bg-[#47b39d]';
    if (stage.status === 'revision') return 'bg-[#eb6b56]';
    if (stage.status === 'in_progress') return 'bg-[#ffc153] animate-pulse';
    return 'bg-[#877373]'; // Неначатые этапы
  };

  return (
    <div className="space-y-4 pt-2 font-sans">
      <div className="flex items-center justify-between text-xs font-bold text-[#b05f6d]">
        <span className="flex items-center gap-1">
          <Calendar className="h-3.5 w-3.5" /> Старт: {new Date(minTime).toLocaleDateString('ru-RU')}
        </span>
        <span>Финиш: {new Date(maxTime).toLocaleDateString('ru-RU')}</span>
      </div>

      <div className="space-y-3">
        {stages.map((stage) => {
          const startPct = getPositionPercent(stage.planStartDate);
          const endPct = getPositionPercent(stage.planEndDate);
          const widthPct = Math.max(endPct - startPct, 4);

          const isOverdue =
            stage.status !== 'completed' &&
            new Date(stage.planEndDate).getTime() < Date.now();

          return (
            <div key={stage.id} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#462446]">
                  {stage.sequence}. {stage.name}
                </span>
                <span className="font-semibold text-[#b05f6d]">
                  {stage.planStartDate} — {stage.planEndDate}
                </span>
              </div>

              {/* Фоновая дорожка шкалы */}
              <div className="relative h-4 w-full rounded-full bg-[#877373]/20">
                <div
                  className={`absolute top-0 h-4 rounded-full transition-all ${getStageColor(stage)}`}
                  style={{
                    left: `${startPct}%`,
                    width: `${widthPct}%`,
                  }}
                  title={`${stage.name} (${stage.status})`}
                />
              </div>

              {/* Индикаторы состояния */}
              <div className="flex items-center gap-2 text-[11px] font-bold">
                {stage.status === 'completed' && (
                  <span className="flex items-center gap-1 text-[#47b39d]">
                    <CheckCircle className="h-3 w-3" /> Этап завершен
                  </span>
                )}
                {stage.status === 'in_progress' && (
                  <span className="flex items-center gap-1 text-[#462446]">
                    <Clock className="h-3 w-3 text-[#ffc153]" /> В работе цеха
                  </span>
                )}
                {stage.status === 'revision' && (
                  <span className="flex items-center gap-1 text-[#eb6b56]">
                    <AlertTriangle className="h-3 w-3" /> Дополнительная обработка
                  </span>
                )}
                {isOverdue && (
                  <span className="flex items-center gap-1 text-[#eb6b56]">
                    (внимание: плановый срок скорректирован)
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}