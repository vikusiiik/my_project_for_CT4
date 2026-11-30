import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '../store/authStore';
import { 
  fetchEmployees, 
  fetchEmployeeTasks, 
  updateStageStatus, 
  type EmployeeTask,
  type UpdateStagePayload 
} from '../api/employeeTasks';
import type { StageStatus } from '../types';
import { 
  Wrench, 
  Play, 
  CheckCircle, 
  AlertOctagon, 
  MessageSquare, 
  FileText, 
  Calendar, 
  UserCheck, 
  Boxes,
  Send,
  Eye,
  EyeOff,
  Lock
} from 'lucide-react';

export function EmployeeWorkspacePage() {
  const queryClient = useQueryClient();
  const { user } = useAuthStore();

  const { data: employees = [] } = useQuery({
    queryKey: ['employees'],
    queryFn: fetchEmployees,
  });

  const [selectedEmployeeName, setSelectedEmployeeName] = useState<string>(() => {
    if (user?.role === 'employee') {
      return user.name;
    }
    return 'Дмитрий Кузнецов';
  });

  useEffect(() => {
    if (user?.role === 'employee') {
      setSelectedEmployeeName(user.name);
    }
  }, [user]);

  const [activeTab, setActiveTab] = useState<'all' | 'in_progress' | 'pending' | 'revision'>('all');

  const [actionTask, setActionTask] = useState<EmployeeTask | null>(null);
  const [targetStatus, setTargetStatus] = useState<StageStatus>('in_progress');
  const [commentText, setCommentText] = useState('');
  const [isClientVisible, setIsClientVisible] = useState(false);

  const { data: tasks = [], isLoading } = useQuery({
    queryKey: ['employeeTasks', selectedEmployeeName],
    queryFn: () => fetchEmployeeTasks(selectedEmployeeName),
    enabled: Boolean(selectedEmployeeName),
  });

  const mutation = useMutation({
    mutationFn: (payload: UpdateStagePayload) => updateStageStatus(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employeeTasks'] });
      queryClient.invalidateQueries({ queryKey: ['adminOrders'] });
      queryClient.invalidateQueries({ queryKey: ['clientOrder'] });
      setActionTask(null);
      setCommentText('');
      setIsClientVisible(false);
    },
  });

  const openActionModal = (task: EmployeeTask, status: StageStatus) => {
    setActionTask(task);
    setTargetStatus(status);
    setCommentText('');
    setIsClientVisible(false);
  };

  const handleActionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!actionTask) return;

    if (targetStatus === 'revision' && !commentText.trim()) {
      alert('При направлении на доработку указание причины обязательно!');
      return;
    }

    mutation.mutate({
      orderId: actionTask.orderId,
      itemId: actionTask.itemId,
      stageId: actionTask.stageId,
      status: targetStatus,
      comment: commentText,
      isClientVisible,
      authorName: user?.name || selectedEmployeeName,
    });
  };

  const filteredTasks = tasks.filter((t) => {
    if (activeTab === 'all') return true;
    return t.status === activeTab;
  });

  const currentEmployee = employees.find((e) => e.name === selectedEmployeeName);
  const isMasterUser = user?.role === 'employee';

  return (
    <div className="space-y-6 font-sans">
      
      {/* Шапка рабочего места мастера */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-3xl border border-[#b05f6d]/20 bg-white p-6 shadow-xs">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#ffc153]/20 px-3 py-1 text-xs font-black !text-[#462446] border border-[#ffc153]/40">
            <Wrench className="h-3.5 w-3.5 text-[#ffc153]" /> Производственный цех
          </div>
          <h1 className="text-2xl font-black !text-[#462446]">
            Рабочее место мастера
          </h1>
          <p className="text-xs !text-[#b05f6d]">
            Фиксация хода работ, регистрация фактических дат и отметок ОТК
          </p>
        </div>

        {/* Выбор активного сотрудника / смены */}
        <div className="flex items-center gap-3">
          <UserCheck className="h-5 w-5 text-[#462446]" />
          <div>
            <div className="flex items-center gap-1.5">
              <label className="block text-[11px] font-black uppercase tracking-wider !text-[#b05f6d]">
                Текущий мастер
              </label>
              {isMasterUser && (
                <span className="flex items-center gap-0.5 text-[10px] !text-[#462446] bg-[#ffc153]/30 px-1.5 py-0.5 rounded font-bold">
                  <Lock className="h-3 w-3" /> зафиксировано
                </span>
              )}
            </div>

            {isMasterUser ? (
              <div className="mt-0.5 rounded-2xl border border-[#b05f6d]/20 bg-[#faf7f9] px-3.5 py-2 text-sm font-black !text-[#462446]">
                {user.name} {user.department ? `— ${user.department}` : ''}
              </div>
            ) : (
              <select
                value={selectedEmployeeName}
                onChange={(e) => setSelectedEmployeeName(e.target.value)}
                className="mt-0.5 rounded-2xl border border-[#b05f6d]/30 bg-white px-3.5 py-2 text-sm font-bold !text-[#462446] shadow-xs focus:border-[#462446] focus:outline-none cursor-pointer"
              >
                {employees.map((emp) => (
                  <option key={emp.id} value={emp.name}>
                    {emp.name} — {emp.department}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>
      </div>

      {/* Фильтры статусов заданий */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <button
            onClick={() => setActiveTab('all')}
            className={`rounded-2xl px-4 py-2 text-xs font-black transition-all cursor-pointer ${
              activeTab === 'all'
                ? 'bg-[#462446] !text-white shadow-xs'
                : 'bg-white !text-[#462446] hover:bg-[#b05f6d]/10 border border-[#b05f6d]/20'
            }`}
          >
            Все задания ({tasks.length})
          </button>
          <button
            onClick={() => setActiveTab('in_progress')}
            className={`rounded-2xl px-4 py-2 text-xs font-black transition-all cursor-pointer ${
              activeTab === 'in_progress'
                ? 'bg-[#ffc153] !text-[#462446] shadow-xs'
                : 'bg-white !text-[#462446] hover:bg-[#b05f6d]/10 border border-[#b05f6d]/20'
            }`}
          >
            В работе ({tasks.filter((t) => t.status === 'in_progress').length})
          </button>
          <button
            onClick={() => setActiveTab('revision')}
            className={`rounded-2xl px-4 py-2 text-xs font-black transition-all cursor-pointer ${
              activeTab === 'revision'
                ? 'bg-[#eb6b56] !text-white shadow-xs'
                : 'bg-white !text-[#462446] hover:bg-[#b05f6d]/10 border border-[#b05f6d]/20'
            }`}
          >
            Требует доработки ({tasks.filter((t) => t.status === 'revision').length})
          </button>
          <button
            onClick={() => setActiveTab('pending')}
            className={`rounded-2xl px-4 py-2 text-xs font-black transition-all cursor-pointer ${
              activeTab === 'pending'
                ? 'bg-[#b05f6d] !text-white shadow-xs'
                : 'bg-white !text-[#462446] hover:bg-[#b05f6d]/10 border border-[#b05f6d]/20'
            }`}
          >
            В очереди ({tasks.filter((t) => t.status === 'pending').length})
          </button>
        </div>

        <span className="text-xs !text-[#b05f6d]">
          Подразделение: <strong className="!text-[#462446]">{currentEmployee?.department || user?.department}</strong>
        </span>
      </div>

      {/* Список сменных заданий мастера */}
      {isLoading ? (
        <div className="space-y-4">
          {[1, 2].map((id) => (
            <div key={id} className="h-44 animate-pulse rounded-3xl bg-white border border-[#b05f6d]/20" />
          ))}
        </div>
      ) : filteredTasks.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[#b05f6d]/30 p-12 text-center !text-[#b05f6d] bg-white">
          Нет назначенных производственных заданий в этой категории.
        </div>
      ) : (
        <div className="space-y-4">
          {filteredTasks.map((task) => {
            const isOverdue =
              task.status !== 'completed' &&
              new Date(task.planEndDate).getTime() < Date.now();

            return (
              <div
                key={`${task.orderId}-${task.itemId}-${task.stageId}`}
                className="rounded-3xl border border-[#b05f6d]/20 bg-white p-6 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:border-[#b05f6d]/40 transition-all"
              >
                {/* Описание изделия и этапа */}
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-black !text-[#462446] bg-[#ffc153]/30 px-3 py-1 rounded-xl">
                      {task.orderNumber}
                    </span>
                    <span className="text-xs !text-[#b05f6d]">
                      Изделие: <strong className="!text-[#462446]">{task.itemName}</strong>
                    </span>
                    {isOverdue && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold !text-[#eb6b56] bg-[#eb6b56]/15 border border-[#eb6b56]/30 px-2.5 py-0.5 rounded-full">
                        Просрочен план
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-black !text-[#462446] flex items-center gap-2">
                    <Boxes className="h-4 w-4 text-[#ffc153]" />
                    Этап №{task.sequence}: {task.stageName}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs !text-[#b05f6d] pt-1">
                    <div>Габариты: <strong className="!text-[#462446]">{task.dimensions}</strong></div>
                    <div>Материалы: <strong className="!text-[#462446]">{task.materials}</strong></div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 !text-[#b05f6d]" />
                      План: {task.planStartDate} — {task.planEndDate}
                    </div>
                    <div>
                      Факт. старт: <strong className="!text-[#462446]">{task.actualStartDate || 'Не начат'}</strong>
                    </div>
                  </div>

                  {/* Документы и чертежи */}
                  {task.documents.length > 0 && (
                    <div className="flex items-center gap-2 pt-2">
                      <FileText className="h-3.5 w-3.5 !text-[#b05f6d]" />
                      <span className="text-xs font-semibold !text-[#462446]">
                        Прикреплено файлов: {task.documents.length} (чертежи и спецификации)
                      </span>
                    </div>
                  )}

                  {/* Последний комментарий/замечание */}
                  {task.comments.length > 0 && (
                    <div className="mt-2 rounded-2xl bg-[#faf7f9] p-3 text-xs !text-[#462446] border border-[#b05f6d]/15">
                      <span className="font-bold !text-[#b05f6d]">{task.comments[0].authorName}:</span> {task.comments[0].text}
                    </div>
                  )}
                </div>

                {/* Блок действий мастера */}
                <div className="flex flex-col sm:flex-row lg:flex-col items-end gap-2.5 shrink-0 border-t lg:border-t-0 pt-4 lg:pt-0 border-[#b05f6d]/15">
                  <div className="mb-1">
                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-black ${
                      task.status === 'completed'
                        ? 'bg-[#47b39d]/20 !text-[#47b39d] border border-[#47b39d]/30'
                        : task.status === 'revision'
                        ? 'bg-[#eb6b56]/20 !text-[#eb6b56] border border-[#eb6b56]/30'
                        : task.status === 'in_progress'
                        ? 'bg-[#ffc153]/30 !text-[#462446] border border-[#ffc153]/50'
                        : 'bg-[#b05f6d]/15 !text-[#462446] border border-[#b05f6d]/30'
                    }`}>
                      {task.status === 'completed'
                        ? 'Завершен'
                        : task.status === 'revision'
                        ? 'Требует доработки'
                        : task.status === 'in_progress'
                        ? 'Выполняется'
                        : 'Не начат'}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {task.status !== 'in_progress' && task.status !== 'completed' && (
                      <button
                        onClick={() => openActionModal(task, 'in_progress')}
                        className="inline-flex items-center gap-1.5 rounded-2xl bg-[#462446] px-4 py-2 text-xs font-black !text-white shadow-xs hover:bg-[#b05f6d] active:scale-95 cursor-pointer transition-all"
                      >
                        <Play className="h-3.5 w-3.5 text-[#ffc153]" /> Взять в работу
                      </button>
                    )}

                    {task.status === 'in_progress' && (
                      <button
                        onClick={() => openActionModal(task, 'completed')}
                        className="inline-flex items-center gap-1.5 rounded-2xl bg-[#47b39d] px-4 py-2 text-xs font-black !text-white shadow-xs hover:opacity-90 active:scale-95 cursor-pointer transition-all"
                      >
                        <CheckCircle className="h-3.5 w-3.5" /> Завершить этап
                      </button>
                    )}

                    {task.status !== 'completed' && (
                      <button
                        onClick={() => openActionModal(task, 'revision')}
                        className="inline-flex items-center gap-1.5 rounded-2xl border border-[#eb6b56]/30 bg-[#eb6b56]/15 px-4 py-2 text-xs font-black !text-[#eb6b56] hover:bg-[#eb6b56] hover:!text-white cursor-pointer transition-all"
                      >
                        <AlertOctagon className="h-3.5 w-3.5" /> На доработку
                      </button>
                    )}

                    <button
                      onClick={() => openActionModal(task, task.status)}
                      className="inline-flex items-center gap-1.5 rounded-2xl border border-[#b05f6d]/30 bg-white px-3.5 py-2 text-xs font-bold !text-[#462446] hover:bg-[#b05f6d]/10 cursor-pointer transition-all"
                      title="Добавить комментарий"
                    >
                      <MessageSquare className="h-3.5 w-3.5 text-[#b05f6d]" /> Заметка
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Модальное окно фиксации прогресса и комментариев */}
      {actionTask && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#462446]/60 p-4 backdrop-blur-xs">
          <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl border border-[#b05f6d]/20">
            <h3 className="text-lg font-black !text-[#462446]">
              {targetStatus === 'completed'
                ? 'Завершение производственного этапа'
                : targetStatus === 'revision'
                ? 'Направление на доработку'
                : targetStatus === 'in_progress'
                ? 'Старт выполнения работ'
                : 'Добавление производственного комментария'}
            </h3>

            <p className="mt-1 text-xs !text-[#b05f6d]">
              Заказ: <strong className="!text-[#462446]">{actionTask.orderNumber}</strong> • {actionTask.stageName}
            </p>

            <form onSubmit={handleActionSubmit} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-bold !text-[#462446]">
                  {targetStatus === 'revision'
                    ? 'Причина направления на доработку (обязательно)'
                    : 'Комментарий к этапу (ход выполнения / дефекты)'}
                </label>
                <textarea
                  rows={3}
                  required={targetStatus === 'revision'}
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder={
                    targetStatus === 'revision'
                      ? 'Укажите конкретную причину: шагрень, скол, несовпадение присадки...'
                      : 'Например: покрытие первым слоем выполнено, отправлено на сушку'
                  }
                  className="mt-1.5 w-full rounded-2xl border border-[#b05f6d]/30 bg-white p-3 text-sm !text-[#462446] shadow-xs focus:border-[#462446] focus:ring-2 focus:ring-[#ffc153]/50 focus:outline-none"
                />
              </div>

              {/* Переключатель видимости клиенту */}
              <div className="flex items-center justify-between rounded-2xl border border-[#b05f6d]/20 bg-[#faf7f9] p-3.5">
                <div className="flex items-center gap-2.5">
                  {isClientVisible ? (
                    <Eye className="h-4 w-4 text-[#47b39d]" />
                  ) : (
                    <EyeOff className="h-4 w-4 text-[#b05f6d]" />
                  )}
                  <div>
                    <span className="text-xs font-black !text-[#462446] block">
                      Отображать комментарий клиенту
                    </span>
                    <span className="text-[11px] !text-[#b05f6d] block font-medium">
                      По умолчанию комментарий виден только цеху и администратору
                    </span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={isClientVisible}
                  onChange={(e) => setIsClientVisible(e.target.checked)}
                  className="h-4 w-4 rounded border-[#b05f6d] text-[#462446] focus:ring-[#ffc153] cursor-pointer"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setActionTask(null)}
                  className="rounded-2xl border border-[#b05f6d]/30 px-4 py-2 text-xs font-bold !text-[#462446] hover:bg-[#b05f6d]/10 cursor-pointer"
                >
                  Отмена
                </button>
                <button
                  type="submit"
                  disabled={mutation.isPending}
                  className="inline-flex items-center gap-1.5 rounded-2xl bg-[#462446] px-5 py-2 text-xs font-black !text-white shadow-xs hover:bg-[#b05f6d] active:scale-95 disabled:opacity-50 cursor-pointer transition-all"
                >
                  <Send className="h-3.5 w-3.5 text-[#ffc153]" />
                  {mutation.isPending ? 'Сохранение...' : 'Подтвердить'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}