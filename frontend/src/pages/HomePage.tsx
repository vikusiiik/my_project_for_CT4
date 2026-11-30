import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { 
  Factory, 
  ShieldCheck, 
  Wrench, 
  BarChart3, 
  ExternalLink, 
  Clock, 
  CheckCircle2, 
  FileText, 
  ArrowRight,
  Sparkles,
  Info
} from 'lucide-react';

export function HomePage() {
  const { user } = useAuthStore();
  const todayFormatted = new Date().toLocaleDateString('ru-RU', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const isMasterUser = user?.role === 'employee';

  return (
    <div className="space-y-8 font-sans">
      
      {/* Приветственный баннер в цветах палитры */}
      <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-[#462446] via-[#b05f6d] to-[#462446] p-8 sm:p-10 text-white shadow-xl">
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold backdrop-blur-md border border-white/20">
            <Sparkles className="h-3.5 w-3.5 text-[#ffc153]" />
            <span className="capitalize">{todayFormatted}</span>
          </div>

          <h1 className="text-3xl font-black tracking-tight sm:text-4xl text-white">
            Добро пожаловать, {user?.name.split(' ')[0] || 'Сотрудник'}!
          </h1>

          <p className="text-sm sm:text-base font-medium text-white/90 leading-relaxed">
            Автоматизированная система управления заказами и контроля технологического цикла мебельного кода.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            {user?.role === 'admin' ? (
              <>
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-black text-[#462446] shadow-md hover:bg-[#ffc153] transition-all active:scale-95"
                >
                  <ShieldCheck className="h-4 w-4 text-[#462446]" />
                  Управление заказами
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/analytics"
                  className="inline-flex items-center gap-2 rounded-xl bg-white/10 border border-white/30 px-5 py-2.5 text-sm font-bold text-white hover:bg-white/20 transition-all"
                >
                  <BarChart3 className="h-4 w-4 text-[#ffc153]" />
                  Аналитика
                </Link>
              </>
            ) : (
              <Link
                to="/workshop"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-black text-[#462446] shadow-md hover:bg-[#ffc153] transition-all active:scale-95"
              >
                <Wrench className="h-4 w-4 text-[#eb6b56]" />
                Перейти к моим заданиям
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </div>

        <div className="absolute right-6 -bottom-10 opacity-15 pointer-events-none text-white">
          <Factory className="h-80 w-80" />
        </div>
      </div>

      {/* Карточки разделов */}
      <div>
        <h2 className="text-lg font-black text-[#462446] mb-4">
          Разделы системы
        </h2>

        <div className={`grid grid-cols-1 ${isMasterUser ? 'max-w-md' : 'md:grid-cols-3'} gap-5`}>
          
          {!isMasterUser && (
            <div className="rounded-3xl border border-[#b05f6d]/20 bg-white p-6 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#462446] text-[#ffc153]">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-[#462446] text-base">
                  Диспетчерская и заказы
                </h3>
                <p className="text-xs text-[#b05f6d] font-medium leading-relaxed">
                  Регистрация контрагентов, калькуляция изделий, контроль плановых сроков и генерация индивидуальных ссылок доступа.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#b05f6d]/15">
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 text-xs font-black text-[#462446] hover:text-[#b05f6d]"
                >
                  Открыть панель администратора <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          )}

          <div className="rounded-3xl border border-[#b05f6d]/20 bg-white p-6 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ffc153] text-[#462446]">
                <Wrench className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-[#462446] text-base">
                Производственные участки
              </h3>
              <p className="text-xs text-[#b05f6d] font-medium leading-relaxed">
                Сменные задания столярного, малярного и сборочного цехов. Взятие в работу, фиксация брака, доработки и чертежи.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#b05f6d]/15">
              <Link
                to="/workshop"
                className="inline-flex items-center gap-1.5 text-xs font-black text-[#b05f6d] hover:text-[#462446]"
              >
                Открыть рабочее место мастера <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {!isMasterUser && (
            <div className="rounded-3xl border border-[#b05f6d]/20 bg-white p-6 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#47b39d] text-white">
                  <ExternalLink className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-[#462446] text-base">
                  Клиентский трекер
                </h3>
                <p className="text-xs text-[#b05f6d] font-medium leading-relaxed">
                  Внешний изолированный экран для заказчиков. 
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#b05f6d]/15">
                <Link
                  to="/order"
                  target="_blank"
                  className="inline-flex items-center gap-1.5 text-xs font-black text-[#47b39d] hover:text-[#462446]"
                >
                  Проверить клиентский вид <ExternalLink className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Памятка по регламенту */}
      <div className="rounded-3xl border border-[#b05f6d]/20 bg-white p-6 shadow-xs space-y-4">
        <h3 className="text-xs font-black uppercase tracking-wider text-[#b05f6d] flex items-center gap-2">
          <Info className="h-4 w-4 text-[#ffc153]" />
          Регламент производственного учета
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="flex items-start gap-3 rounded-2xl bg-[#47b39d]/10 p-4 border border-[#47b39d]/20">
            <CheckCircle2 className="h-5 w-5 text-[#47b39d] shrink-0 mt-0.5" />
            <div>
              <strong className="block text-[#462446] font-bold mb-1">
                Своевременный старт этапов
              </strong>
              Мастер фиксирует фактический запуск работ для точного расчета времени.
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-2xl bg-[#ffc153]/15 p-4 border border-[#ffc153]/30">
            <Clock className="h-5 w-5 text-[#462446] shrink-0 mt-0.5" />
            <div>
              <strong className="block text-[#462446] font-bold mb-1">
                Автоматический пересчет
              </strong>
              Завершение всех этапов переводит заказ в статус «Готов к передаче».
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-2xl bg-[#b05f6d]/10 p-4 border border-[#b05f6d]/20">
            <FileText className="h-5 w-5 text-[#b05f6d] shrink-0 mt-0.5" />
            <div>
              <strong className="block text-[#462446] font-bold mb-1">
                Конфиденциальность заметок
              </strong>
              Внутренние замечания ОТК и цеха остаются скрытыми от клиента.
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}