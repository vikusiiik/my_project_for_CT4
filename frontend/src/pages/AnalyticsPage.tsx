import { useQuery } from '@tanstack/react-query';
import { fetchAdminOrders } from '../api/adminOrders';
import { 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Banknote, 
  Factory, 
  Flame, 
  Layers, 
  ShieldAlert, 
  ArrowUpRight, 
  Sparkles 
} from 'lucide-react';

export function AnalyticsPage() {
  const { data: orders = [], isLoading } = useQuery({
    queryKey: ['adminOrders'],
    queryFn: fetchAdminOrders,
  });

  if (isLoading) {
    return <div className="p-8 text-center !text-[#b05f6d] font-bold">Загрузка аналитики...</div>;
  }

  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const totalItemsCount = orders.reduce((sum, o) => sum + o.items.length, 0);

  const allStages = orders.flatMap((o) =>
    o.items.flatMap((it) =>
      it.stages.map((st) => ({
        ...st,
        orderNumber: o.orderNumber,
        itemName: it.name,
      }))
    )
  );

  const totalStagesCount = allStages.length || 1;
  const completedStages = allStages.filter((s) => s.status === 'completed');
  const inProgressStages = allStages.filter((s) => s.status === 'in_progress');
  const revisionStages = allStages.filter((s) => s.status === 'revision');
  const pendingStages = allStages.filter((s) => s.status === 'pending');
  const overdueStages = allStages.filter(
    (s) => s.status !== 'completed' && new Date(s.planEndDate).getTime() < Date.now()
  );

  const delayedCompleted = completedStages.filter(
    (s) => s.actualEndDate && new Date(s.actualEndDate).getTime() > new Date(s.planEndDate).getTime()
  ).length;
  const onTimeRate = Math.round(
    ((completedStages.length - delayedCompleted) / (completedStages.length || 1)) * 100
  );

  const departmentStats = [
    { name: 'Столярный цех', color: 'bg-[#ffc153]', stages: allStages.filter((s) => s.assignedDepartment === 'Столярный цех') },
    { name: 'Малярный цех', color: 'bg-[#b05f6d]', stages: allStages.filter((s) => s.assignedDepartment === 'Малярный цех') },
    { name: 'Цех сборки и ОТК', color: 'bg-[#47b39d]', stages: allStages.filter((s) => s.assignedDepartment === 'Цех сборки и ОТК') },
  ];

  const customOrdersSum = orders.filter((o) => o.type === 'custom').reduce((sum, o) => sum + o.totalAmount, 0);
  const standardOrdersSum = orders.filter((o) => o.type === 'standard').reduce((sum, o) => sum + o.totalAmount, 0);
  const customPercent = Math.round((customOrdersSum / (totalRevenue || 1)) * 100);

  return (
    <div className="space-y-8 font-sans">
      
      {/* Шапка аналитики */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-3xl border border-[#b05f6d]/20 bg-white p-6 shadow-xs">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#462446]/10 px-3 py-1 text-xs font-black !text-[#462446]">
            <Sparkles className="h-3.5 w-3.5 text-[#ffc153]" /> Аналитика предприятия
          </div>
          <h1 className="text-2xl font-black !text-[#462446] sm:text-3xl">
            Сводные показатели производства
          </h1>
          <p className="text-xs !text-[#b05f6d]">
            Контроль загрузки цехов, сроков изготовления и инцидентов контроля качества
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#b05f6d]/20 bg-[#faf7f9] px-3.5 py-2 text-xs font-black !text-[#462446]">
          <Factory className="h-4 w-4 text-[#47b39d]" />
          Заказов в работе: {orders.length}
        </span>
      </div>

      {/* Верхние KPI */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-3xl border border-[#b05f6d]/20 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-[#b05f6d]">
            <span className="text-xs font-black uppercase tracking-wider">Объем заказов</span>
            <Banknote className="h-5 w-5 text-[#47b39d]" />
          </div>
          <div className="mt-3 text-2xl font-black !text-[#462446]">
            {totalRevenue.toLocaleString('ru-RU')} ₽
          </div>
          <div className="mt-2 flex items-center gap-1 text-xs font-bold !text-[#47b39d]">
            <ArrowUpRight className="h-3.5 w-3.5" />
            <span>{totalItemsCount} изделий в производстве</span>
          </div>
        </div>

        <div className="rounded-3xl border border-[#b05f6d]/20 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-[#b05f6d]">
            <span className="text-xs font-black uppercase tracking-wider">Соблюдение сроков</span>
            <TrendingUp className="h-5 w-5 text-[#47b39d]" />
          </div>
          <div className="mt-3 text-2xl font-black !text-[#47b39d]">
            {onTimeRate}%
          </div>
          <div className="mt-2 text-xs font-semibold !text-[#b05f6d]">
            Без опозданий: {completedStages.length - delayedCompleted} из {completedStages.length}
          </div>
        </div>

        <div className="rounded-3xl border border-[#b05f6d]/20 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-[#b05f6d]">
            <span className="text-xs font-black uppercase tracking-wider">Претензии ОТК</span>
            <AlertTriangle className="h-5 w-5 text-[#eb6b56]" />
          </div>
          <div className="mt-3 text-2xl font-black !text-[#eb6b56]">
            {revisionStages.length} <span className="text-xs font-medium !text-[#b05f6d]">на доработке</span>
          </div>
          <div className="mt-2 text-xs font-bold !text-[#eb6b56]">
            {Math.round((revisionStages.length / totalStagesCount) * 100)}% от всех этапов
          </div>
        </div>

        <div className="rounded-3xl border border-[#b05f6d]/20 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-[#b05f6d]">
            <span className="text-xs font-black uppercase tracking-wider">Просрочка дедлайнов</span>
            <Flame className="h-5 w-5 text-[#ffc153]" />
          </div>
          <div className="mt-3 text-2xl font-black !text-[#eb6b56]">
            {overdueStages.length} <span className="text-xs font-medium !text-[#b05f6d]">этапов</span>
          </div>
          <div className="mt-2 text-xs font-bold !text-[#ffc153]">
            Требует внимания цеха
          </div>
        </div>
      </div>

      {/* Воронка и загрузка цехов */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-3xl border border-[#b05f6d]/20 bg-white p-6 shadow-xs space-y-5">
          <h3 className="font-black text-base !text-[#462446] flex items-center gap-2">
            <Layers className="h-4 w-4 text-[#ffc153]" />
            Распределение операций ({totalStagesCount} этапов)
          </h3>

          <div className="space-y-2">
            <div className="flex h-5 w-full rounded-full overflow-hidden bg-[#faf7f9] p-0.5">
              <div
                style={{ width: `${(completedStages.length / totalStagesCount) * 100}%` }}
                className="bg-[#47b39d] rounded-l-full"
                title="Завершено"
              />
              <div
                style={{ width: `${(inProgressStages.length / totalStagesCount) * 100}%` }}
                className="bg-[#ffc153]"
                title="В работе"
              />
              <div
                style={{ width: `${(revisionStages.length / totalStagesCount) * 100}%` }}
                className="bg-[#eb6b56]"
                title="Доработка"
              />
              <div
                style={{ width: `${(pendingStages.length / totalStagesCount) * 100}%` }}
                className="bg-[#b05f6d]/30 rounded-r-full"
                title="Очередь"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 text-xs font-bold">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#47b39d]" />
                <span className="!text-[#462446]">Завершено ({completedStages.length})</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#ffc153]" />
                <span className="!text-[#462446]">В процессе ({inProgressStages.length})</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#eb6b56]" />
                <span className="!text-[#462446]">Доработка ({revisionStages.length})</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#b05f6d]/40" />
                <span className="!text-[#b05f6d]">В очереди ({pendingStages.length})</span>
              </div>
            </div>
          </div>

          <div className="pt-4 space-y-3 border-t border-[#b05f6d]/15">
            <h4 className="text-xs font-black uppercase tracking-wider !text-[#b05f6d]">
              Загрузка участков
            </h4>

            {departmentStats.map((dept) => {
              const deptCompleted = dept.stages.filter((s) => s.status === 'completed').length;
              const deptProgress = Math.round((deptCompleted / (dept.stages.length || 1)) * 100);

              return (
                <div key={dept.name} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold !text-[#462446]">
                    <span>{dept.name}</span>
                    <span className="!text-[#b05f6d]">
                      {deptCompleted} / {dept.stages.length} этапов ({deptProgress}%)
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#faf7f9] overflow-hidden">
                    <div
                      className={`h-full ${dept.color} transition-all duration-500`}
                      style={{ width: `${deptProgress}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Структура портфеля */}
        <div className="rounded-3xl border border-[#b05f6d]/20 bg-white p-6 shadow-xs flex flex-col justify-between space-y-4">
          <div>
            <h3 className="font-black text-base !text-[#462446]">
              Структура выручки
            </h3>
            <p className="text-xs !text-[#b05f6d]">Кастомные заказы vs Типовые</p>

            <div className="mt-6 flex flex-col items-center justify-center">
              <div className="relative flex h-36 w-36 items-center justify-center rounded-full border-8 border-[#462446] bg-[#faf7f9]">
                <div className="text-center">
                  <span className="text-2xl font-black !text-[#462446]">
                    {customPercent}%
                  </span>
                  <span className="block text-[10px] uppercase font-bold !text-[#b05f6d]">Кастом</span>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-3 text-xs font-bold">
              <div className="flex items-center justify-between p-3 rounded-2xl bg-[#462446]/5 border border-[#462446]/10">
                <span className="!text-[#462446]">Индивидуальные:</span>
                <span className="!text-[#462446] font-black">{customOrdersSum.toLocaleString('ru-RU')} ₽</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-2xl bg-[#faf7f9] border border-[#b05f6d]/20">
                <span className="!text-[#b05f6d]">Типовые:</span>
                <span className="!text-[#462446] font-black">{standardOrdersSum.toLocaleString('ru-RU')} ₽</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Журнал внимания (задержки и претензии ОТК) */}
      <div className="rounded-3xl border border-[#b05f6d]/20 bg-white p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-[#b05f6d]/15 pb-4">
          <div>
            <h3 className="font-black text-base !text-[#462446] flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-[#eb6b56]" />
              Журнал внимания (задержки и претензии ОТК)
            </h3>
            <p className="text-xs !text-[#b05f6d] mt-0.5">Операции, требующие согласования или переделки</p>
          </div>
          <span className="rounded-full bg-[#eb6b56]/15 px-3 py-1 text-xs font-black !text-[#eb6b56] border border-[#eb6b56]/30">
            {revisionStages.length + overdueStages.length} инцидентов
          </span>
        </div>

        {revisionStages.length === 0 && overdueStages.length === 0 ? (
          <div className="flex items-center gap-2 text-xs font-bold !text-[#47b39d] p-4 bg-[#47b39d]/10 rounded-2xl border border-[#47b39d]/20">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            Все производственные этапы укладываются в согласованный график предприятия.
          </div>
        ) : (
          <div className="divide-y divide-[#b05f6d]/15 text-xs">
            {revisionStages.map((st) => (
              <div key={st.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-black !text-[#462446]">{st.orderNumber}</span>
                    <span className="font-bold !text-[#462446]">{st.itemName}</span>
                    <span className="!text-[#b05f6d]">→ {st.name}</span>
                  </div>
                  <span className="!text-[#b05f6d] block mt-1">
                    Ответственный: <strong className="!text-[#462446]">{st.assignedDepartment}</strong> ({st.assignedEmployeeName})
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 font-bold !text-[#eb6b56] bg-[#eb6b56]/15 border border-[#eb6b56]/30 px-3 py-1 rounded-xl">
                    <AlertTriangle className="h-3.5 w-3.5" /> На доработке
                  </span>
                </div>
              </div>
            ))}

            {overdueStages.map((st) => (
              <div key={st.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-black !text-[#462446]">{st.orderNumber}</span>
                    <span className="font-bold !text-[#462446]">{st.itemName}</span>
                    <span className="!text-[#b05f6d]">→ {st.name}</span>
                  </div>
                  <span className="!text-[#b05f6d] block mt-1">
                    Плановый срок истек: <strong className="!text-[#eb6b56]">{st.planEndDate}</strong>
                  </span>
                </div>
                <div>
                  <span className="inline-flex items-center gap-1.5 font-bold !text-[#462446] bg-[#ffc153]/25 border border-[#ffc153]/50 px-3 py-1 rounded-xl">
                    <Clock className="h-3.5 w-3.5 text-[#ffc153]" /> Просрочен дедлайн
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}