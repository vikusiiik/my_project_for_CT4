import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  updateOrderStatus,
  toggleTokenRevocation,
  regenerateAccessToken,
  toggleDocumentVisibility,
} from '../../api/adminOrders';
import type { AdminOrder, OrderStatus, StageStatus } from '../../types';
import { GanttChart } from '../GanttChart';
import {
  X,
  Link2,
  RotateCw,
  ShieldAlert,
  Check,
  Eye,
  EyeOff,
  FileText,
  Boxes,
  MessageSquareLock,
  User,
  Phone,
  Mail,
  Copy,
} from 'lucide-react';

interface OrderDetailDrawerProps {
  order: AdminOrder | null;
  onClose: () => void;
}

const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  registered: 'Зарегистрирован',
  agreed: 'Согласован',
  in_production: 'В производстве',
  ready_for_delivery: 'Готов к передаче',
  completed: 'Завершен (выдан)',
  cancelled: 'Отменен',
};

const STAGE_STATUS_LABELS: Record<StageStatus, string> = {
  pending: 'В очереди (план)',
  in_progress: 'Выполняется',
  completed: 'Завершен',
  revision: 'Требует доработки',
};

const STAGE_STATUS_COLORS: Record<StageStatus, string> = {
  pending:
    'bg-[#e3c5ca] text-[#462446]! border-[#b05f6d]/30',
  in_progress:
    'bg-[#ffc153]/30 text-[#462446]! border-[#ffc153]/50',
  completed:
    'bg-[#47b39d]/20 text-[#462446]! border-[#47b39d]/40',
  revision:
    'bg-[#eb6b56]/20 text-[#462446]! border-[#eb6b56]/40',
};

export function OrderDetailDrawer({
  order,
  onClose,
}: OrderDetailDrawerProps) {
  const queryClient = useQueryClient();
  const [copied, setCopied] = useState(false);

  const invalidateRelatedQueries = () => {
    void queryClient.invalidateQueries({ queryKey: ['adminOrders'] });
    void queryClient.invalidateQueries({ queryKey: ['clientOrder'] });
    void queryClient.invalidateQueries({ queryKey: ['employeeTasks'] });
  };

  const statusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: OrderStatus }) =>
      updateOrderStatus(id, status),
    onSuccess: invalidateRelatedQueries,
  });

  const revokeMutation = useMutation({
    mutationFn: (id: string) => toggleTokenRevocation(id),
    onSuccess: invalidateRelatedQueries,
  });

  const regenMutation = useMutation({
    mutationFn: (id: string) => regenerateAccessToken(id),
    onSuccess: invalidateRelatedQueries,
  });

  const docVisibilityMutation = useMutation({
    mutationFn: ({
      orderId,
      docId,
    }: {
      orderId: string;
      docId: string;
    }) => toggleDocumentVisibility(orderId, docId),
    onSuccess: invalidateRelatedQueries,
  });

  if (!order) return null;

  const clientPortalUrl =
    `${window.location.origin}/order?token=${order.accessToken}`;

  const handleCopyLink = () => {
    void navigator.clipboard.writeText(clientPortalUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#e3c5ca]/80 font-sans backdrop-blur-xs">
      <div className="h-full w-full max-w-3xl space-y-6 overflow-y-auto border-l border-[#b05f6d]/20 bg-white p-6 text-[#462446] shadow-2xl sm:p-8">
        {/* Шапка окна */}
        <div className="flex items-center justify-between border-b border-[#b05f6d]/20 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-lg bg-[#ffc153]/30 px-2.5 py-0.5 text-xs font-black tracking-wider text-[#462446]! uppercase">
                {order.orderNumber}
              </span>

              <span className="rounded-lg border border-[#b05f6d]/20 bg-[#e3c5ca]/40 px-2 py-0.5 text-xs font-bold text-[#462446]!">
                {order.type === 'custom' ? 'Индивидуальный' : 'Типовой'}
              </span>
            </div>

            <h2 className="mt-1.5 text-xl font-black text-[#462446]!">
              Управление заказом
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть управление заказом"
            className="cursor-pointer rounded-xl p-2 text-[#b05f6d]! hover:bg-[#e3c5ca]/50 hover:text-[#462446]!"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Управление статусом */}
        <div className="flex flex-col justify-between gap-3 rounded-3xl border border-[#b05f6d]/20 bg-[#e3c5ca]/30 p-4 sm:flex-row sm:items-center">
          <div>
            <span className="block text-xs font-bold text-[#b05f6d]!">
              Текущее состояние:
            </span>
            <span className="text-sm font-black text-[#462446]!">
              {ORDER_STATUS_LABELS[order.status]}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-[#b05f6d]!">
              Сменить:
            </span>

            <select
              value={order.status}
              onChange={(event) =>
                statusMutation.mutate({
                  id: order.id,
                  status: event.target.value as OrderStatus,
                })
              }
              className="cursor-pointer rounded-2xl border border-[#b05f6d]/30 bg-white px-3 py-1.5 text-xs font-black text-[#462446]! shadow-xs focus:border-[#462446] focus:outline-none"
            >
              <option value="registered">Зарегистрирован</option>
              <option value="agreed">Согласован</option>
              <option value="in_production">В производстве</option>
              <option value="ready_for_delivery">Готов к передаче</option>
              <option value="completed">Завершен (выдан)</option>
              <option value="cancelled">Отменен</option>
            </select>
          </div>
        </div>

        {/* Клиент и финансовые условия */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-3xl border border-[#b05f6d]/20 bg-white p-4">
            <h4 className="mb-2 flex items-center gap-1.5 text-xs font-black tracking-wider text-[#b05f6d]! uppercase">
              <User className="h-3.5 w-3.5" />
              Контрагент
            </h4>

            <p className="text-sm font-black text-[#462446]!">
              {order.client.name}
            </p>

            <div className="mt-2 space-y-1 text-xs font-medium text-[#b05f6d]!">
              <p className="flex items-center gap-1.5">
                <Phone className="h-3 w-3" />
                {order.client.phone}
              </p>
              <p className="flex items-center gap-1.5">
                <Mail className="h-3 w-3" />
                {order.client.email}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-[#b05f6d]/20 bg-white p-4">
            <h4 className="mb-1 text-xs font-black tracking-wider text-[#b05f6d]! uppercase">
              Финансовые условия
            </h4>

            <div className="text-2xl font-black text-[#462446]!">
              {order.totalAmount.toLocaleString('ru-RU')} ₽
            </div>

            <span className="text-xs text-[#b05f6d]!">
              Срок готовности:{' '}
              <strong className="text-[#462446]!">
                {order.agreedDeliveryDate}
              </strong>
            </span>
          </div>
        </div>

        {/* Клиентская ссылка */}
        <div className="space-y-3 rounded-3xl border border-[#b05f6d]/20 bg-[#e3c5ca]/30 p-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-black text-[#462446]!">
              <Link2 className="h-4 w-4 text-[#b05f6d]" />
              Клиентский токен доступа
            </span>

            {order.isRevoked ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#eb6b56]/40 bg-[#eb6b56]/20 px-2.5 py-0.5 text-[11px] font-black text-[#462446]!">
                <ShieldAlert className="h-3 w-3 text-[#eb6b56]" />
                Отозвана
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#47b39d]/40 bg-[#47b39d]/20 px-2.5 py-0.5 text-[11px] font-black text-[#462446]!">
                <Check className="h-3 w-3 text-[#47b39d]" />
                Активна (до{' '}
                {new Date(order.tokenExpiresAt).toLocaleDateString('ru-RU')})
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={
                order.isRevoked
                  ? 'Ссылка отозвана администратором'
                  : clientPortalUrl
              }
              className="flex-1 rounded-2xl border border-[#b05f6d]/30 bg-white px-3 py-2 text-xs font-semibold text-[#462446]! select-all"
            />

            <button
              type="button"
              onClick={handleCopyLink}
              disabled={order.isRevoked}
              className="inline-flex cursor-pointer items-center gap-1 rounded-2xl bg-[#462446] px-3.5 py-2 text-xs font-black text-white! transition-all hover:bg-[#b05f6d] disabled:opacity-40"
            >
              <Copy className="h-3 w-3 text-[#ffc153]" />
              {copied ? 'Скопировано!' : 'Копировать'}
            </button>
          </div>

          <div className="flex gap-2 pt-1">
            <button
              type="button"
              onClick={() => revokeMutation.mutate(order.id)}
              className={`cursor-pointer rounded-2xl px-3.5 py-1.5 text-xs font-black transition-colors ${
                order.isRevoked
                  ? 'bg-[#47b39d] text-[#462446]! hover:opacity-90'
                  : 'border border-[#eb6b56]/40 bg-[#eb6b56]/20 text-[#462446]! hover:bg-[#eb6b56]'
              }`}
            >
              {order.isRevoked ? 'Восстановить доступ' : 'Отозвать ссылку'}
            </button>

            <button
              type="button"
              onClick={() => regenMutation.mutate(order.id)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-2xl border border-[#b05f6d]/30 bg-white px-3.5 py-1.5 text-xs font-bold text-[#462446]! transition-all hover:bg-[#e3c5ca]/50"
            >
              <RotateCw className="h-3 w-3 text-[#b05f6d]" />
              Перевыпустить токен
            </button>
          </div>
        </div>

        {/* Производство */}
        <div className="space-y-4">
          <h3 className="flex items-center gap-2 text-base font-black text-[#462446]!">
            <Boxes className="h-4 w-4 text-[#b05f6d]" />
            Производственные задания и этапы
          </h3>

          {order.items.map((item) => (
            <div
              key={item.id}
              className="space-y-3 rounded-3xl border border-[#b05f6d]/20 bg-white p-4"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="text-sm font-bold text-[#462446]!">
                    {item.name} ({item.quantity} шт.)
                  </h4>
                  <p className="text-xs text-[#b05f6d]!">
                    {item.materials}
                  </p>
                </div>

                <span className="text-xs font-black text-[#462446]!">
                  {item.totalPrice.toLocaleString('ru-RU')} ₽
                </span>
              </div>

              <GanttChart stages={item.stages} />

              <div className="mt-2 divide-y divide-[#b05f6d]/15 text-xs">
                {item.stages.map((stage) => (
                  <div
                    key={stage.id}
                    className="flex items-center justify-between py-2 text-[#462446]!"
                  >
                    <div>
                      <span className="font-bold">
                        {stage.sequence}. {stage.name}
                      </span>
                      <span className="ml-2 text-[#b05f6d]!">
                        ({stage.assignedDepartment} —{' '}
                        {stage.assignedEmployeeName})
                      </span>
                    </div>

                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-black ${STAGE_STATUS_COLORS[stage.status]}`}
                    >
                      {STAGE_STATUS_LABELS[stage.status]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Документы */}
        <div className="space-y-3">
          <h3 className="flex items-center gap-2 text-base font-black text-[#462446]!">
            <FileText className="h-4 w-4 text-[#b05f6d]" />
            Документация и права доступа
          </h3>

          {order.documents.length === 0 ? (
            <p className="text-xs text-[#b05f6d]!">
              Файлы пока не прикреплены к заказу.
            </p>
          ) : (
            <div className="space-y-2">
              {order.documents.map((document) => (
                <div
                  key={document.id}
                  className="flex items-center justify-between rounded-2xl border border-[#b05f6d]/20 bg-[#e3c5ca]/30 p-3 text-xs"
                >
                  <div>
                    <p className="font-black text-[#462446]!">
                      {document.title}
                    </p>
                    <span className="text-[#b05f6d]!">
                      {document.fileSize} • Загружен {document.uploadDate}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      docVisibilityMutation.mutate({
                        orderId: order.id,
                        docId: document.id,
                      })
                    }
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1 font-black text-[#462446]! transition-colors ${
                      document.isClientVisible
                        ? 'border-[#47b39d]/40 bg-[#47b39d]/20'
                        : 'border-[#b05f6d]/30 bg-[#e3c5ca]'
                    }`}
                  >
                    {document.isClientVisible ? (
                      <>
                        <Eye className="h-3.5 w-3.5 text-[#47b39d]" />
                        Виден клиенту
                      </>
                    ) : (
                      <>
                        <EyeOff className="h-3.5 w-3.5 text-[#b05f6d]" />
                        Скрыт (только цех)
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Комментарии */}
        <div className="space-y-3">
          <h3 className="flex items-center gap-2 text-base font-black text-[#462446]!">
            <MessageSquareLock className="h-4 w-4 text-[#b05f6d]" />
            Журнал комментариев цеха
          </h3>

          <div className="space-y-2">
            {order.timeline.map((comment) => (
              <div
                key={comment.id}
                className={`rounded-2xl border p-3.5 text-xs ${
                  comment.isClientVisible
                    ? 'border-[#47b39d]/30 bg-[#47b39d]/10'
                    : 'border-[#b05f6d]/20 bg-[#e3c5ca]/30'
                }`}
              >
                <div className="mb-1 flex items-center justify-between text-[#b05f6d]!">
                  <span className="font-black text-[#462446]!">
                    {comment.authorName} ({comment.stageName})
                  </span>
                  <span>{comment.createdAt}</span>
                </div>

                <p className="font-medium text-[#462446]!">
                  {comment.text}
                </p>

                <div className="mt-1 text-[11px] font-bold text-[#b05f6d]!">
                  {comment.isClientVisible
                    ? '• Доступно клиенту'
                    : '• Внутренний комментарий'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}