// ============================================================================
// БАЗОВЫЕ СТАТУСЫ И ТИПЫ МЕБЕЛЬНОГО ПРОИЗВОДСТВА
// ============================================================================

export type OrderStatus =
  | 'registered'        // Зарегистрирован
  | 'agreed'            // Согласован
  | 'in_production'     // В производстве
  | 'ready_for_delivery'// Готов к передаче / выдаче
  | 'completed'         // Завершен (выдан клиенту)
  | 'cancelled';        // Отменен

export type OrderType = 'standard' | 'custom'; // Типовой или индивидуальный

export type StageStatus =
  | 'pending'           // Не начат (в плане)
  | 'in_progress'       // Выполняется
  | 'completed'         // Завершен
  | 'revision';         // Требует доработки

export type DocumentType = 'drawing' | 'specification' | 'render' | 'act';

// ============================================================================
// ПОЛЬЗОВАТЕЛИ, СОТРУДНИКИ И КОНТРАГЕНТЫ
// ============================================================================

export interface Client {
  id: string;
  name: string;
  phone: string;
  email: string;
  category: 'individual' | 'legal';
}

export interface Employee {
  id: string;
  name: string;
  department: string;
  role: string;
}

// ============================================================================
// ДОКУМЕНТАЦИЯ И КОММЕНТАРИИ
// ============================================================================

export interface ClientDocument {
  id: string;
  title: string;
  type: DocumentType;
  fileSize: string;
  uploadDate: string;
  isClientVisible: boolean;
  downloadUrl: string;
}

export type AdminDocument = ClientDocument;

export interface ClientComment {
  id: string;
  stageName: string;
  authorRole: string;
  createdAt: string;
  text: string;
  isClientVisible: boolean;
}

export interface AdminComment {
  id: string;
  stageName: string;
  authorName: string;
  createdAt: string;
  text: string;
  isClientVisible: boolean;
}

// ============================================================================
// ЭТАПЫ ПРОИЗВОДСТВА И ДИАГРАММА ГАНТА
// ============================================================================

export interface ProductionStage {
  id: string;
  name: string;
  sequence: number;
  status: StageStatus;
  planStartDate: string;
  planEndDate: string;
  actualStartDate?: string;
  actualEndDate?: string;
}

export interface AdminStage extends ProductionStage {
  assignedDepartment: string;
  assignedEmployeeName: string;
}

// ============================================================================
// ИЗДЕЛИЯ И СОСТАВ ЗАКАЗА
// ============================================================================

export interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  dimensions: string; // Формат: ВхШхГ в мм
  materials: string;
  stages: ProductionStage[];
}

export interface AdminOrderItem {
  id: string;
  name: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  dimensions: string;
  materials: string;
  stages: AdminStage[];
}

// ============================================================================
// ПРЕДСТАВЛЕНИЯ ЗАКАЗОВ (КЛИЕНТ И АДМИНИСТРАТОР)
// ============================================================================

export interface ClientOrderView {
  orderNumber: string;
  accessToken: string;
  tokenExpiresAt: string;
  isRevoked: boolean;
  orderDate: string;
  agreedDeliveryDate: string;
  status: OrderStatus;
  items: OrderItem[];
  documents: ClientDocument[];
  timeline: ClientComment[];
}

export interface AdminOrder {
  id: string;
  orderNumber: string;
  type: OrderType;
  client: Client;
  orderDate: string;
  agreedDeliveryDate: string;
  status: OrderStatus;
  totalAmount: number;
  accessToken: string;
  tokenExpiresAt: string;
  isRevoked: boolean;
  items: AdminOrderItem[];
  documents: AdminDocument[];
  timeline: AdminComment[];
}

// ============================================================================
// СОВМЕСТИМОСТЬ СО СТАРЫМИ ТЕСТОВЫМИ КОМПОНЕНТАМИ (HomePage)
// ============================================================================

export type ProjectStatus = 'planning' | 'in_progress' | 'completed';
export type ProjectPriority = 'low' | 'medium' | 'high';

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  status: ProjectStatus;
  priority: ProjectPriority;
  updatedAt: string;
}

export type UserRole = 'admin' | 'employee';

export interface UserAccount {
  id: string;
  login: string;
  password?: string;
  name: string;
  role: UserRole;
  department?: string;
}

