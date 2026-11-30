import React from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import App from './App';
import './index.css';

// Конфигурация поведения кэша по умолчанию
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 2, // 2 минуты данные считаются свежими и не перезапрашиваются
      retry: 1, // При ошибке повторять запрос ровно 1 раз
      refetchOnWindowFocus: false, // Отключаем частый рефетч при смене вкладок в браузере во время разработки
    },
  },
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
      {/* Плавающая кнопка инструментов в левом/правом углу (видна только в dev-режиме) */}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  </React.StrictMode>
);