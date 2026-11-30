import type { UserAccount } from '../types';

export const MOCK_USERS: UserAccount[] = [
  {
    id: 'usr-1',
    login: 'admin',
    password: '123',
    name: 'Иван Сергеевич (Главный технолог / Администратор)',
    role: 'admin',
  },
  {
    id: 'usr-2',
    login: 'kuznetsov',
    password: '123',
    name: 'Дмитрий Кузнецов',
    role: 'employee',
    department: 'Столярный цех',
  },
  {
    id: 'usr-3',
    login: 'popov',
    password: '123',
    name: 'Алексей Попов',
    role: 'employee',
    department: 'Малярный цех',
  },
  {
    id: 'usr-4',
    login: 'ilin',
    password: '123',
    name: 'Сергей Ильин',
    role: 'employee',
    department: 'Цех сборки и ОТК',
  },
];