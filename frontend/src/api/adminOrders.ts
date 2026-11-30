import { ADMIN_ORDERS, MOCK_CLIENTS } from '../mocks/mockData';
import type { AdminOrder, OrderStatus } from '../types';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchAdminOrders(): Promise<AdminOrder[]> {
  await delay(350);
  return [...ADMIN_ORDERS];
}

export async function updateOrderStatus(orderId: string, newStatus: OrderStatus): Promise<AdminOrder> {
  await delay(300);
  const order = ADMIN_ORDERS.find((o) => o.id === orderId);
  if (!order) throw new Error('Заказ не найден');
  order.status = newStatus;
  return { ...order };
}

export async function toggleTokenRevocation(orderId: string): Promise<AdminOrder> {
  await delay(300);
  const order = ADMIN_ORDERS.find((o) => o.id === orderId);
  if (!order) throw new Error('Заказ не найден');
  order.isRevoked = !order.isRevoked;
  return { ...order };
}

export async function regenerateAccessToken(orderId: string): Promise<AdminOrder> {
  await delay(300);
  const order = ADMIN_ORDERS.find((o) => o.id === orderId);
  if (!order) throw new Error('Заказ не найден');
  order.accessToken = `token-${Math.random().toString(36).substring(2, 9)}`;
  order.isRevoked = false;
  order.tokenExpiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString(); // +30 дней
  return { ...order };
}

export async function toggleDocumentVisibility(orderId: string, documentId: string): Promise<AdminOrder> {
  await delay(250);
  const order = ADMIN_ORDERS.find((o) => o.id === orderId);
  if (!order) throw new Error('Заказ не найден');
  const doc = order.documents.find((d) => d.id === documentId);
  if (doc) {
    doc.isClientVisible = !doc.isClientVisible;
  }
  return { ...order };
}

export interface CreateOrderPayload {
  clientId: string;
  type: 'standard' | 'custom';
  agreedDeliveryDate: string;
  itemName: string;
  quantity: number;
  unitPrice: number;
  dimensions: string;
  materials: string;
}

export async function createOrder(payload: CreateOrderPayload): Promise<AdminOrder> {
  await delay(400);
  const client = MOCK_CLIENTS.find((c) => c.id === payload.clientId) || MOCK_CLIENTS[0];
  const newNumber = `ORD-2026-${Math.floor(120 + Math.random() * 800)}`;
  const newToken = `token-${Math.random().toString(36).substring(2, 9)}`;

  const newOrder: AdminOrder = {
    id: `ord-${Date.now()}`,
    orderNumber: newNumber,
    type: payload.type,
    client,
    orderDate: new Date().toISOString().split('T')[0],
    agreedDeliveryDate: payload.agreedDeliveryDate,
    status: 'agreed',
    totalAmount: payload.unitPrice * payload.quantity,
    accessToken: newToken,
    tokenExpiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString(),
    isRevoked: false,
    items: [
      {
        id: `it-${Date.now()}`,
        name: payload.itemName,
        quantity: payload.quantity,
        unitPrice: payload.unitPrice,
        totalPrice: payload.unitPrice * payload.quantity,
        dimensions: payload.dimensions,
        materials: payload.materials,
        stages: [
          {
            id: `stg-${Date.now()}-1`,
            name: 'Раскрой и механическая обработка',
            sequence: 1,
            status: 'pending',
            planStartDate: new Date().toISOString().split('T')[0],
            planEndDate: payload.agreedDeliveryDate,
            assignedDepartment: 'Столярный цех',
            assignedEmployeeName: 'Дмитрий Кузнецов',
          },
        ],
      },
    ],
    documents: [],
    timeline: [],
  };

  ADMIN_ORDERS.unshift(newOrder);
  return newOrder;
}