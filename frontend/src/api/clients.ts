import { MOCK_CLIENTS } from '../mocks/mockData';
import type { Client } from '../types';

export interface CreateClientPayload {
  name: string;
  phone: string;
  email: string;
  category: Client['category'];
}

const delay = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

export async function createClient(
  payload: CreateClientPayload,
): Promise<Client> {
  await delay(250);

  const name = payload.name.trim();
  const phone = payload.phone.trim();
  const email = payload.email.trim();

  if (!name) {
    throw new Error('Укажите ФИО клиента или название организации.');
  }

  if (!phone) {
    throw new Error('Укажите телефон клиента.');
  }

  const client: Client = {
    id: `cli-${crypto.randomUUID()}`,
    name,
    phone,
    email,
    category: payload.category,
  };

  MOCK_CLIENTS.push(client);

  return { ...client };
}