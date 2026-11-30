import type { OrderStatus } from '../types';
import { Check, Clock, PackageCheck, FileCheck, Hammer, Truck, XCircle } from 'lucide-react';

interface OrderStatusStepperProps {
  currentStatus: OrderStatus;
}

interface StepConfig {
  key: OrderStatus;
  label: string;
  icon: typeof Clock;
}

const ORDER_STEPS: StepConfig[] = [
  { key: 'registered', label: 'Регистрация', icon: FileCheck },
  { key: 'agreed', label: 'Согласован', icon: PackageCheck },
  { key: 'in_production', label: 'Производство', icon: Hammer },
  { key: 'ready_for_delivery', label: 'Готов к выдаче', icon: Truck },
  { key: 'completed', label: 'Выдан клиенту', icon: Check },
];

export function OrderStatusStepper({ currentStatus }: OrderStatusStepperProps) {
  if (currentStatus === 'cancelled') {
    return (
      <div className="flex items-center gap-2 rounded-xl border border-[#eb6b56] bg-[#eb6b56]/10 p-4 text-[#eb6b56]">
        <XCircle className="h-5 w-5 shrink-0" />
        <span className="text-sm font-bold">Заказ был отменен</span>
      </div>
    );
  }

  const currentIndex = ORDER_STEPS.findIndex((s) => s.key === currentStatus);

  return (
    <div className="w-full py-4">
      {/* Мобильная шкала */}
      <div className="sm:hidden space-y-2">
        <div className="flex justify-between text-xs font-bold">
          <span className="text-[#b05f6d]">Этап заказа:</span>
          <span className="text-[#462446]">
            {ORDER_STEPS[Math.max(0, currentIndex)]?.label}
          </span>
        </div>
        <div className="h-2.5 w-full rounded-full bg-[#b05f6d]/20 overflow-hidden">
          <div
            className="h-full bg-[#462446] transition-all duration-500"
            style={{
              width: `${((Math.max(0, currentIndex) + 1) / ORDER_STEPS.length) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Десктопная шкала */}
      <div className="hidden sm:flex items-center justify-between relative">
        <div className="absolute top-1/2 left-6 right-6 -translate-y-1/2 h-1.5 bg-[#b05f6d]/20 -z-0" />

        <div
          className="absolute top-1/2 left-6 -translate-y-1/2 h-1.5 bg-[#462446] transition-all duration-500 -z-0"
          style={{
            width: `${(Math.max(0, currentIndex) / (ORDER_STEPS.length - 1)) * 100}%`,
            maxWidth: 'calc(100% - 3rem)',
          }}
        />

        {ORDER_STEPS.map((step, index) => {
          const Icon = step.icon;
          const isCompleted = index < currentIndex;
          const isCurrent = index === currentIndex;

          return (
            <div key={step.key} className="flex flex-col items-center relative z-10 group">
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-full border-2 transition-all ${
                  isCompleted
                    ? 'border-[#47b39d] bg-[#47b39d] text-white shadow-md'
                    : isCurrent
                    ? 'border-[#462446] bg-white text-[#462446] ring-4 ring-[#ffc153]'
                    : 'border-[#b05f6d]/30 bg-white text-[#b05f6d]'
                }`}
              >
                {isCompleted ? (
                  <Check className="h-5 w-5 stroke-[2.5]" />
                ) : (
                  <Icon className={`h-5 w-5 ${isCurrent ? 'animate-pulse text-[#462446]' : ''}`} />
                )}
              </div>

              <span
                className={`mt-2.5 text-xs font-bold text-center whitespace-nowrap transition-colors ${
                  isCurrent
                    ? 'text-[#462446]'
                    : isCompleted
                    ? 'text-[#47b39d]'
                    : 'text-[#b05f6d]/70'
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}