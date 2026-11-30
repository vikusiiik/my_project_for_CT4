import { MOCK_CLIENT_ORDERS } from '../mocks/mockData';
import type { ClientOrderView } from '../types';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchClientOrderByQuery(query: string): Promise<ClientOrderView | null> {
  await delay(450);

  const cleanQuery = query.trim().toUpperCase();
  const order = MOCK_CLIENT_ORDERS.find(
    (o) => o.orderNumber.toUpperCase() === cleanQuery || o.accessToken.toUpperCase() === cleanQuery
  );

  if (!order) return null;

  // Проверка срока действия и признака отзыва
  const isExpired = new Date(order.tokenExpiresAt).getTime() < Date.now();
  if (order.isRevoked || isExpired) {
    throw new Error('ACCESS_DENIED');
  }

  // Фильтруем данные, отдавая клиенту только разрешенные документы и комментарии
  return {
    ...order,
    documents: order.documents.filter((d) => d.isClientVisible),
    timeline: order.timeline.filter((t) => t.isClientVisible),
  };
}