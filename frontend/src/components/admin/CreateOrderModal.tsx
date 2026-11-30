import { useState } from 'react';
import type { FormEvent } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  createOrder,
  type CreateOrderPayload,
} from '../../api/adminOrders';
import {
  createClient,
  type CreateClientPayload,
} from '../../api/clients';
import { MOCK_CLIENTS } from '../../mocks/mockData';
import type { Client } from '../../types';
import {
  X,
  PlusCircle,
  UserPlus,
  Users,
  AlertCircle,
} from 'lucide-react';

interface CreateOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SubmitOrderPayload {
  order: CreateOrderPayload;
  newClient: CreateClientPayload | null;
}

const inputClass =
  'mt-1 w-full rounded-2xl border border-[#b05f6d]/30 bg-white p-2.5 text-sm font-semibold text-[#462446]! placeholder:text-[#b05f6d] focus:border-[#462446] focus:ring-2 focus:ring-[#ffc153]/50 focus:outline-none';

const labelClass =
  'block text-xs font-bold text-[#462446]!';

export function CreateOrderModal({
  isOpen,
  onClose,
}: CreateOrderModalProps) {
  const queryClient = useQueryClient();

  const [clientMode, setClientMode] =
    useState<'existing' | 'new'>('existing');

  const [clientId, setClientId] =
    useState(MOCK_CLIENTS[0]?.id ?? '');

  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientCategory, setClientCategory] =
    useState<Client['category']>('individual');

  const [type, setType] =
    useState<'standard' | 'custom'>('custom');

  const [agreedDeliveryDate, setAgreedDeliveryDate] =
    useState('2026-11-30');

  const [itemName, setItemName] = useState('');
  const [quantity, setQuantity] = useState(0);
  const [unitPrice, setUnitPrice] = useState(0);

  const [dimensions, setDimensions] =
    useState('');

  const [materials, setMaterials] =
    useState('');

  const [validationError, setValidationError] = useState('');

  const mutation = useMutation({
    mutationFn: async (payload: SubmitOrderPayload) => {
      let resolvedClientId = payload.order.clientId;

      if (payload.newClient) {
        const client = await createClient(payload.newClient);

        resolvedClientId = client.id;

        // Если создание заказа завершится ошибкой,
        // повторная отправка использует уже созданного клиента.
        setClientId(client.id);
        setClientMode('existing');
      }

      return createOrder({
        ...payload.order,
        clientId: resolvedClientId,
      });
    },

    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ['adminOrders'],
      });

      void queryClient.invalidateQueries({
        queryKey: ['clientOrder'],
      });

      void queryClient.invalidateQueries({
        queryKey: ['employeeTasks'],
      });

      void queryClient.invalidateQueries({
        queryKey: ['clients'],
      });

      setItemName('');
      setClientName('');
      setClientPhone('');
      setClientEmail('');
      setClientCategory('individual');
      setValidationError('');

      onClose();
    },
  });

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setValidationError('');
    mutation.reset();

    if (!itemName.trim()) {
      setValidationError('Введите наименование изделия.');
      return;
    }

    if (
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      !Number.isFinite(unitPrice) ||
      unitPrice < 1000
    ) {
      setValidationError('Проверьте количество и цену изделия.');
      return;
    }

    if (clientMode === 'existing') {
      const clientExists = MOCK_CLIENTS.some(
        (client) => client.id === clientId,
      );

      if (!clientExists) {
        setValidationError('Выберите клиента или создайте нового.');
        return;
      }
    }

    if (
      clientMode === 'new' &&
      (!clientName.trim() || !clientPhone.trim())
    ) {
      setValidationError('Укажите имя клиента и телефон.');
      return;
    }

    mutation.mutate({
      order: {
        clientId,
        type,
        agreedDeliveryDate,
        itemName: itemName.trim(),
        quantity,
        unitPrice,
        dimensions: dimensions.trim(),
        materials: materials.trim(),
      },

      newClient:
        clientMode === 'new'
          ? {
              name: clientName,
              phone: clientPhone,
              email: clientEmail,
              category: clientCategory,
            }
          : null,
    });
  };

  const errorMessage =
    validationError ||
    (mutation.error instanceof Error
      ? mutation.error.message
      : '');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#e3c5ca]/80 p-4 font-sans backdrop-blur-xs">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-order-title"
        className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[#b05f6d]/20 bg-white p-6 text-[#462446] shadow-2xl sm:p-7"
      >
        <div className="flex items-center justify-between border-b border-[#b05f6d]/20 pb-4">
          <h3
            id="create-order-title"
            className="text-lg font-black text-[#462446]!"
          >
            Регистрация нового заказа
          </h3>

          <button
            type="button"
            onClick={onClose}
            disabled={mutation.isPending}
            aria-label="Закрыть окно"
            className="cursor-pointer rounded-xl p-1.5 text-[#b05f6d]! hover:bg-[#e3c5ca]/50 disabled:opacity-50"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          {errorMessage && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-2xl border border-[#eb6b56]/40 bg-[#eb6b56]/15 p-3 text-sm text-[#462446]!"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#eb6b56]" />
              <span>{errorMessage}</span>
            </div>
          )}

          <fieldset
            disabled={mutation.isPending}
            className="space-y-4 disabled:opacity-70"
          >
            {/* Способ выбора клиента */}
            <div className="grid grid-cols-2 gap-2 rounded-2xl bg-[#e3c5ca]/30 p-1.5">
              <button
                type="button"
                onClick={() => setClientMode('existing')}
                className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold transition-colors ${
                  clientMode === 'existing'
                    ? 'bg-[#462446] text-white!'
                    : 'text-[#462446]! hover:bg-white'
                }`}
              >
                <Users className="h-4 w-4" />
                Существующий клиент
              </button>

              <button
                type="button"
                onClick={() => setClientMode('new')}
                className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold transition-colors ${
                  clientMode === 'new'
                    ? 'bg-[#462446] text-white!'
                    : 'text-[#462446]! hover:bg-white'
                }`}
              >
                <UserPlus className="h-4 w-4" />
                Новый клиент
              </button>
            </div>

            {/* Существующий клиент */}
            {clientMode === 'existing' && (
              <div>
                <label htmlFor="order-client" className={labelClass}>
                  Клиент
                </label>

                <select
                  id="order-client"
                  value={clientId}
                  onChange={(event) => setClientId(event.target.value)}
                  required
                  className={inputClass}
                >
                  <option value="" disabled>
                    Выберите клиента
                  </option>

                  {MOCK_CLIENTS.map((client) => (
                    <option key={client.id} value={client.id}>
                      {client.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Новый клиент */}
            {clientMode === 'new' && (
              <div className="space-y-3 rounded-2xl border border-[#b05f6d]/20 bg-[#e3c5ca]/20 p-4">
                <h4 className="flex items-center gap-2 text-sm font-bold text-[#462446]!">
                  <UserPlus className="h-4 w-4 text-[#b05f6d]" />
                  Данные нового клиента
                </h4>

                <div>
                  <label htmlFor="client-category" className={labelClass}>
                    Категория
                  </label>

                  <select
                    id="client-category"
                    value={clientCategory}
                    onChange={(event) =>
                      setClientCategory(
                        event.target.value as Client['category'],
                      )
                    }
                    className={inputClass}
                  >
                    <option value="individual">Физическое лицо</option>
                    <option value="legal">Юридическое лицо</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="client-name" className={labelClass}>
                    {clientCategory === 'legal'
                      ? 'Название организации'
                      : 'ФИО клиента'}
                  </label>

                  <input
                    id="client-name"
                    type="text"
                    required
                    value={clientName}
                    onChange={(event) => setClientName(event.target.value)}
                    placeholder={
                      clientCategory === 'legal'
                        ? 'Введите название организации'
                        : 'Введите фамилию, имя и отчество'
                    }
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="client-phone" className={labelClass}>
                      Телефон
                    </label>

                    <input
                      id="client-phone"
                      type="tel"
                      required
                      value={clientPhone}
                      onChange={(event) =>
                        setClientPhone(event.target.value)
                      }
                      placeholder="+7 (___) ___-__-__"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="client-email" className={labelClass}>
                      Электронная почта
                    </label>

                    <input
                      id="client-email"
                      type="email"
                      value={clientEmail}
                      onChange={(event) =>
                        setClientEmail(event.target.value)
                      }
                      placeholder="Введите почту"
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
            )}

            <div>
              <label htmlFor="order-type" className={labelClass}>
                Тип заказа
              </label>

              <select
                id="order-type"
                value={type}
                onChange={(event) =>
                  setType(event.target.value as 'standard' | 'custom')
                }
                className={inputClass}
              >
                <option value="custom">Индивидуальный</option>
                <option value="standard">Типовой</option>
              </select>
            </div>

            <div>
              <label htmlFor="order-item-name" className={labelClass}>
                Наименование основного изделия
              </label>

              <input
                id="order-item-name"
                type="text"
                required
                value={itemName}
                onChange={(event) => setItemName(event.target.value)}
                placeholder="Например: Шкаф-купе трехстворчатый"
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="order-quantity" className={labelClass}>
                  Количество
                </label>

                <input
                  id="order-quantity"
                  type="number"
                  required
                  min="1"
                  step="1"
                  value={quantity}
                  onChange={(event) =>
                    setQuantity(Number(event.target.value))
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="order-price" className={labelClass}>
                  Цена за единицу (₽)
                </label>

                <input
                  id="order-price"
                  type="number"
                  required
                  min="1000"
                  step="500"
                  value={unitPrice}
                  onChange={(event) =>
                    setUnitPrice(Number(event.target.value))
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="order-date" className={labelClass}>
                  Срок сдачи
                </label>

                <input
                  id="order-date"
                  type="date"
                  required
                  value={agreedDeliveryDate}
                  onChange={(event) =>
                    setAgreedDeliveryDate(event.target.value)
                  }
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="order-dimensions" className={labelClass}>
                  Габариты (ВхШхГ)
                </label>

                <input
                  id="order-dimensions"
                  type="text"
                  value={dimensions}
                  onChange={(event) => setDimensions(event.target.value)}
                  placeholder="Введите размеры"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="order-materials" className={labelClass}>
                  Материалы и отделка
                </label>

                <input
                  id="order-materials"
                  type="text"
                  value={materials}
                  onChange={(event) => setMaterials(event.target.value)}
                  placeholder="Например, МДФ, шпон дуба, матовый лак"
                  className={inputClass}
                />
              </div>
            </div>
          </fieldset>

          <div className="flex items-center justify-between rounded-2xl border border-[#47b39d]/30 bg-[#47b39d]/15 p-3.5">
            <span className="text-xs font-bold text-[#462446]!">
              Итоговая сумма:
            </span>

            <span className="text-base font-black text-[#462446]!">
              {(quantity * unitPrice).toLocaleString('ru-RU')} ₽
            </span>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={mutation.isPending}
              className="cursor-pointer rounded-2xl border border-[#b05f6d]/30 bg-[#e3c5ca]/30 px-4 py-2 text-sm font-bold text-[#462446]! hover:bg-[#e3c5ca]/60 disabled:opacity-50"
            >
              Отмена
            </button>

            <button
              type="submit"
              disabled={mutation.isPending}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-2xl bg-[#462446] px-5 py-2 text-sm font-black text-white! shadow-xs transition-all hover:bg-[#b05f6d] active:scale-95 disabled:opacity-50"
            >
              <PlusCircle className="h-4 w-4 text-[#ffc153]" />

              {mutation.isPending
                ? 'Сохранение...'
                : 'Зарегистрировать заказ'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}