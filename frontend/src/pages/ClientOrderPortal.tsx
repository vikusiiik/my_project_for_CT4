import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchClientOrderByQuery } from '../api/clientOrders';
import { GanttChart } from '../components/GanttChart';
import { OrderStatusStepper } from '../components/OrderStatusStepper';
import type { OrderStatus } from '../types';
import { 
  Search, 
  Package, 
  FileText, 
  Download, 
  CheckCircle2, 
  Truck, 
  Clock, 
  ShieldAlert, 
  Boxes,
  HelpCircle,
  Calendar,
  Layers
} from 'lucide-react';

function getOrderStatusBadge(status: OrderStatus) {
  switch (status) {
    case 'ready_for_delivery':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#47b39d]/15 px-3.5 py-1 text-xs font-bold !text-[#47b39d] border border-[#47b39d]/30">
          <Truck className="h-3.5 w-3.5" /> Готов к выдаче / доставке
        </span>
      );
    case 'in_production':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ffc153]/25 px-3.5 py-1 text-xs font-bold !text-[#462446] border border-[#ffc153]/40">
          <Clock className="h-3.5 w-3.5 text-[#ffc153]" /> В процессе изготовления
        </span>
      );
    case 'agreed':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#b05f6d]/15 px-3.5 py-1 text-xs font-bold !text-[#b05f6d] border border-[#b05f6d]/30">
          Согласован
        </span>
      );
    case 'completed':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#47b39d] px-3.5 py-1 text-xs font-bold !text-white">
          <CheckCircle2 className="h-3.5 w-3.5" /> Заказ выдан клиенту
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center rounded-full bg-[#b05f6d]/10 px-3.5 py-1 text-xs font-bold !text-[#462446] border border-[#b05f6d]/20">
          Зарегистрирован
        </span>
      );
  }
}

export function ClientOrderPortal() {
  const [searchInput, setSearchInput] = useState('ORD-2026-108');
  const [activeQuery, setActiveQuery] = useState('ORD-2026-108');

  const { data: order, isLoading, isError, error, isFetching } = useQuery({
    queryKey: ['clientOrder', activeQuery],
    queryFn: () => fetchClientOrderByQuery(activeQuery),
    enabled: Boolean(activeQuery),
    refetchInterval: 1000 * 30,
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setActiveQuery(searchInput.trim());
    }
  };

  return (
    <div className="min-h-screen bg-[#faf7f9] py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="mx-auto max-w-4xl space-y-8">
        
        {/* Заголовок клиентского портала */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#462446] px-3.5 py-1 text-xs font-bold !text-[#ffc153]">
            <Package className="h-3.5 w-3.5" /> Мебельный код • Клиентский портал
          </div>
          <h1 className="text-3xl font-black tracking-tight !text-[#462446] sm:text-4xl">
            Отслеживание производства
          </h1>
          <p className="text-xs font-medium !text-[#b05f6d] max-w-lg mx-auto">
            Введите номер вашего заказа или секретный токен ссылки, чтобы увидеть актуальный статус и диаграмму изготовления.
          </p>
        </div>

        {/* Поисковая панель */}
        <form onSubmit={handleSearch} className="flex gap-2 max-w-xl mx-auto">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-[#b05f6d]" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Например: ORD-2026-108 или токен ссылки"
              className="w-full rounded-2xl border border-[#b05f6d]/30 bg-white py-2.5 pl-10 pr-4 text-sm !text-[#462446] focus:border-[#462446] focus:ring-2 focus:ring-[#ffc153]/50 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={isFetching}
            className="rounded-2xl bg-[#462446] px-6 py-2.5 text-sm font-black !text-white hover:bg-[#b05f6d] active:scale-95 disabled:opacity-50 transition-all cursor-pointer"
          >
            {isFetching ? 'Поиск...' : 'Найти'}
          </button>
        </form>

        {/* Состояние загрузки */}
        {isLoading && (
          <div className="h-64 animate-pulse rounded-3xl bg-white border border-[#b05f6d]/20 p-8" />
        )}

        {/* Ошибка: отозванная или просроченная ссылка */}
        {isError && (
          <div className="rounded-3xl border border-[#eb6b56]/30 bg-[#eb6b56]/10 p-6 text-center !text-[#eb6b56]">
            <ShieldAlert className="mx-auto h-10 w-10 mb-2" />
            <h3 className="font-bold text-base">
              {error?.message === 'ACCESS_DENIED'
                ? 'Ссылка недействительна или ее срок действия истек'
                : 'Ошибка поиска заказа'}
            </h3>
            <p className="mt-1 text-xs opacity-90 max-w-md mx-auto">
              Пожалуйста, свяжитесь с менеджером предприятия для получения действующей ссылки на заказ.
            </p>
          </div>
        )}

        {/* Результат не найден */}
        {!isLoading && !isError && !order && activeQuery && (
          <div className="rounded-3xl border border-dashed border-[#b05f6d]/30 p-8 text-center !text-[#b05f6d] bg-white">
            <HelpCircle className="mx-auto h-8 w-8 text-[#b05f6d] mb-2" />
            Заказ по запросу «{activeQuery}» не найден. Проверьте правильность введенного номера.
          </div>
        )}

        {/* Карточка найденного заказа */}
        {order && (
          <div className="space-y-6">
            {/* Паспорт заказа */}
            <div className="rounded-3xl border border-[#b05f6d]/20 bg-white p-6 shadow-xs sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#b05f6d]/15 pb-6">
                <div>
                  <span className="text-xs font-black uppercase tracking-wider !text-[#eb6b56]">
                    Заказ {order.orderNumber}
                  </span>
                  <h2 className="mt-1 text-xl font-black !text-[#462446]">
                    Параметры и согласованные сроки
                  </h2>
                </div>
                <div>{getOrderStatusBadge(order.status)}</div>
              </div>

              {/* Таймлайн */}
              <div className="py-4 border-b border-[#b05f6d]/15">
                <OrderStatusStepper currentStatus={order.status} />
              </div>

              {/* Сводные метаданные */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 text-sm">
                <div>
                  <span className="!text-[#b05f6d] block text-xs font-bold flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" /> Дата оформления
                  </span>
                  <span className="font-bold !text-[#462446] mt-0.5 block">
                    {order.orderDate}
                  </span>
                </div>
                <div>
                  <span className="!text-[#b05f6d] block text-xs font-bold flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> Плановый срок готовности
                  </span>
                  <span className="font-black !text-[#eb6b56] mt-0.5 block">
                    {order.agreedDeliveryDate}
                  </span>
                </div>
                <div>
                  <span className="!text-[#b05f6d] block text-xs font-bold flex items-center gap-1">
                    <Layers className="h-3.5 w-3.5" /> Позиций в заказе
                  </span>
                  <span className="font-bold !text-[#462446] mt-0.5 block">
                    {order.items.length} изд.
                  </span>
                </div>
              </div>
            </div>

            {/* Изделия и диаграмма Ганта */}
            <div className="space-y-4">
              <h3 className="text-lg font-black !text-[#462446] flex items-center gap-2">
                <Boxes className="h-5 w-5 text-[#ffc153]" />
                Этапы изготовления по изделиям
              </h3>

              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="rounded-3xl border border-[#b05f6d]/20 bg-white p-6 shadow-xs"
                >
                  <div className="border-b border-[#b05f6d]/15 pb-4">
                    <h4 className="font-bold !text-[#462446] text-base">
                      {item.name} <span className="text-xs font-semibold !text-[#b05f6d]">({item.quantity} шт.)</span>
                    </h4>
                    <p className="mt-1 text-xs !text-[#b05f6d]">
                      Габариты: {item.dimensions} • Материалы: {item.materials}
                    </p>
                  </div>

                  {/* Диаграмма Ганта для конкретного изделия */}
                  <div className="mt-4">
                    <GanttChart stages={item.stages} />
                  </div>
                </div>
              ))}
            </div>

            {/* Разрешенные документы */}
            {order.documents.length > 0 && (
              <div className="rounded-3xl border border-[#b05f6d]/20 bg-white p-6 shadow-xs">
                <h3 className="text-base font-black !text-[#462446] flex items-center gap-2 mb-4">
                  <FileText className="h-5 w-5 text-[#ffc153]" />
                  Утвержденная документация и эскизы
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {order.documents.map((doc) => (
                    <div
                      key={doc.id}
                      className="flex items-center justify-between rounded-2xl border border-[#b05f6d]/20 bg-[#faf7f9] p-3.5"
                    >
                      <div className="overflow-hidden pr-2">
                        <p className="truncate text-sm font-bold !text-[#462446]">
                          {doc.title}
                        </p>
                        <span className="text-xs !text-[#b05f6d]">
                          {doc.fileSize} • Загружен {doc.uploadDate}
                        </span>
                      </div>
                      <a
                        href={doc.downloadUrl}
                        className="rounded-xl p-2 !text-[#462446] hover:bg-[#ffc153]/30 transition-colors"
                        title="Скачать документ"
                      >
                        <Download className="h-4 w-4" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Открытые комментарии цеха */}
            {order.timeline.length > 0 && (
              <div className="rounded-3xl border border-[#b05f6d]/20 bg-white p-6 shadow-xs">
                <h3 className="text-base font-black !text-[#462446] mb-4">
                  Ход выполнения работ
                </h3>
                <div className="space-y-4">
                  {order.timeline.map((entry) => (
                    <div key={entry.id} className="border-l-2 border-[#47b39d] pl-4 space-y-1">
                      <div className="flex items-center gap-2 text-xs !text-[#b05f6d]">
                        <span className="font-bold !text-[#462446]">
                          {entry.stageName}
                        </span>
                        <span>•</span>
                        <span>{entry.createdAt}</span>
                      </div>
                      <p className="text-sm font-medium !text-[#462446]">
                        {entry.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}