import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchAdminOrders } from '../api/adminOrders';
import { CreateOrderModal } from '../components/admin/CreateOrderModal';
import { OrderDetailDrawer } from '../components/admin/OrderDetailDrawer';
import type { AdminOrder, OrderStatus } from '../types';
import { 
  Plus, 
  Search, 
  AlertTriangle, 
  Clock, 
  Truck, 
  Eye,
  Filter
} from 'lucide-react';

const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  registered: 'Зарегистрирован',
  agreed: 'Согласован',
  in_production: 'В производстве',
  ready_for_delivery: 'Готов к передаче',
  completed: 'Завершен (выдан)',
  cancelled: 'Отменен',
};

function getStatusBadgeStyle(status: OrderStatus) {
  switch (status) {
    case 'in_production':
      return 'bg-[#ffc153]/25 !text-[#462446] border border-[#ffc153]/40';
    case 'ready_for_delivery':
      return 'bg-[#47b39d]/20 !text-[#47b39d] border border-[#47b39d]/30';
    case 'completed':
      return 'bg-[#e3c5ca] !text-[#462446] border border-[#b05f6d]/30';
    case 'agreed':
      return 'bg-[#b05f6d]/15 !text-[#462446] border border-[#b05f6d]/30';
    case 'cancelled':
      return 'bg-[#eb6b56]/20 !text-[#eb6b56] border border-[#eb6b56]/30';
    default:
      return 'bg-[#e3c5ca]/50 !text-[#b05f6d] border border-[#b05f6d]/20';
  }
}

export function AdminDashboardPage() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<AdminOrder | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const { data: orders = [], isLoading } = useQuery({
    queryKey: ['adminOrders'],
    queryFn: fetchAdminOrders,
  });

  const inProductionCount = orders.filter((o) => o.status === 'in_production').length;
  const readyCount = orders.filter((o) => o.status === 'ready_for_delivery').length;
  const revisionCount = orders.filter((o) =>
    o.items.some((it) => it.stages.some((st) => st.status === 'revision'))
  ).length;
  const overdueCount = orders.filter((o) =>
    o.items.some((it) =>
      it.stages.some(
        (st) =>
          st.status !== 'completed' &&
          new Date(st.planEndDate).getTime() < Date.now()
      )
    )
  ).length;

  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      o.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
      o.client.name.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 font-sans">
      
      {/* Шапка рабочего места */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-black tracking-tight !text-[#462446]">
            Панель управления производством
          </h1>
          <p className="text-sm font-medium !text-[#b05f6d]">
            Управление заказами, графиком цехов и доступом клиентов.
          </p>
        </div>
        <button
          onClick={() => setIsCreateOpen(true)}
          className="inline-flex items-center gap-2 rounded-2xl bg-[#462446] px-5 py-2.5 text-sm font-black !text-white shadow-xs hover:bg-[#b05f6d] active:scale-95 transition-all cursor-pointer"
        >
          <Plus className="h-4 w-4 text-[#ffc153]" />
          Новый заказ
        </button>
      </div>

      {/* Аналитические виджеты */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-3xl border border-[#b05f6d]/20 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-[#b05f6d]">
            <span className="text-xs font-black uppercase tracking-wider">В производстве</span>
            <Clock className="h-5 w-5 text-[#ffc153]" />
          </div>
          <div className="mt-3 text-3xl font-black !text-[#462446]">
            {inProductionCount}
          </div>
        </div>

        <div className="rounded-3xl border border-[#b05f6d]/20 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-[#b05f6d]">
            <span className="text-xs font-black uppercase tracking-wider">Готовы к выдаче</span>
            <Truck className="h-5 w-5 text-[#47b39d]" />
          </div>
          <div className="mt-3 text-3xl font-black !text-[#47b39d]">
            {readyCount}
          </div>
        </div>

        <div className="rounded-3xl border border-[#b05f6d]/20 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-[#b05f6d]">
            <span className="text-xs font-black uppercase tracking-wider">На доработке</span>
            <AlertTriangle className="h-5 w-5 text-[#eb6b56]" />
          </div>
          <div className="mt-3 text-3xl font-black !text-[#eb6b56]">
            {revisionCount}
          </div>
        </div>

        <div className="rounded-3xl border border-[#b05f6d]/20 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-[#b05f6d]">
            <span className="text-xs font-black uppercase tracking-wider">Просрочка</span>
            <AlertTriangle className="h-5 w-5 text-[#ffc153]" />
          </div>
          <div className="mt-3 text-3xl font-black !text-[#eb6b56]">
            {overdueCount}
          </div>
        </div>
      </div>

      {/* Фильтры и поиск */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-[#b05f6d]" />
          <input
            type="text"
            placeholder="Поиск по номеру заказа или клиенту..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-2xl border border-[#b05f6d]/30 bg-white py-2 pl-10 pr-4 text-sm !text-[#462446] shadow-xs focus:border-[#462446] focus:ring-2 focus:ring-[#ffc153]/50 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-[#b05f6d]" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-2xl border border-[#b05f6d]/30 bg-white px-3.5 py-2 text-sm font-bold !text-[#462446] shadow-xs focus:border-[#462446] focus:outline-none cursor-pointer"
          >
            <option value="all">Все статусы</option>
            <option value="registered">Зарегистрирован</option>
            <option value="agreed">Согласован</option>
            <option value="in_production">В производстве</option>
            <option value="ready_for_delivery">Готов к передаче</option>
            <option value="completed">Завершен (выдан)</option>
            <option value="cancelled">Отменен</option>
          </select>
        </div>
      </div>

      {/* Таблица заказов */}
      <div className="overflow-hidden rounded-3xl border border-[#b05f6d]/20 bg-white shadow-xs">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#e3c5ca]/30 text-xs font-black !text-[#b05f6d] uppercase tracking-wider border-b border-[#b05f6d]/15">
            <tr>
              <th className="px-6 py-4">Номер / Тип</th>
              <th className="px-6 py-4">Заказчик</th>
              <th className="px-6 py-4">Срок сдачи</th>
              <th className="px-6 py-4">Сумма</th>
              <th className="px-6 py-4">Состояние</th>
              <th className="px-6 py-4 text-right">Действие</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#b05f6d]/15">
            {isLoading ? (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center !text-[#b05f6d] font-bold">
                  Загрузка заказов...
                </td>
              </tr>
            ) : filteredOrders.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center !text-[#b05f6d] font-bold">
                  Заказы не найдены.
                </td>
              </tr>
            ) : (
              filteredOrders.map((o) => (
                <tr key={o.id} className="hover:bg-[#e3c5ca]/20 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-black !text-[#462446]">{o.orderNumber}</span>
                    <span className="block text-xs font-medium !text-[#b05f6d]">
                      {o.type === 'custom' ? 'Индивидуальный' : 'Типовой'}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-bold !text-[#462446]">
                    {o.client.name}
                  </td>
                  <td className="px-6 py-4 font-semibold !text-[#b05f6d]">
                    {o.agreedDeliveryDate}
                  </td>
                  <td className="px-6 py-4 font-black !text-[#462446]">
                    {o.totalAmount.toLocaleString('ru-RU')} ₽
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex rounded-full px-3 py-0.5 text-xs font-bold ${getStatusBadgeStyle(o.status)}`}>
                      {ORDER_STATUS_LABELS[o.status] || o.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => setSelectedOrder(o)}
                      className="inline-flex items-center gap-1 rounded-2xl border border-[#b05f6d]/30 bg-white px-3.5 py-1.5 text-xs font-black !text-[#462446] shadow-xs hover:bg-[#e3c5ca]/40 cursor-pointer transition-all"
                    >
                      <Eye className="h-3.5 w-3.5 text-[#b05f6d]" />
                      Открыть
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Модальное окно создания заказа */}
      <CreateOrderModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
      />

      {/* Детальная шторка выбранного заказа */}
      <OrderDetailDrawer
        order={selectedOrder}
        onClose={() => setSelectedOrder(null)}
      />
    </div>
  );
}