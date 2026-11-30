import { ADMIN_ORDERS, MOCK_EMPLOYEES } from '../mocks/mockData';
import type { Employee, StageStatus } from '../types';

export interface EmployeeTask {
  orderId: string;
  orderNumber: string;
  itemId: string;
  itemName: string;
  dimensions: string;
  materials: string;
  stageId: string;
  stageName: string;
  sequence: number;
  status: StageStatus;
  planStartDate: string;
  planEndDate: string;
  actualStartDate?: string;
  actualEndDate?: string;
  assignedDepartment: string;
  assignedEmployeeName: string;
  documents: Array<{
    id: string;
    title: string;
    type: string;
    fileSize: string;
    downloadUrl: string;
  }>;
  comments: Array<{
    id: string;
    stageName: string;
    authorName: string;
    createdAt: string;
    text: string;
    isClientVisible: boolean;
  }>;
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchEmployees(): Promise<Employee[]> {
  await delay(200);
  return [...MOCK_EMPLOYEES];
}

export async function fetchEmployeeTasks(employeeName: string): Promise<EmployeeTask[]> {
  await delay(300);
  const tasks: EmployeeTask[] = [];

  for (const order of ADMIN_ORDERS) {
    for (const item of order.items) {
      for (const stage of item.stages) {
        if (!employeeName || stage.assignedEmployeeName === employeeName) {
          tasks.push({
            orderId: order.id,
            orderNumber: order.orderNumber,
            itemId: item.id,
            itemName: item.name,
            dimensions: item.dimensions,
            materials: item.materials,
            stageId: stage.id,
            stageName: stage.name,
            sequence: stage.sequence,
            status: stage.status,
            planStartDate: stage.planStartDate,
            planEndDate: stage.planEndDate,
            actualStartDate: stage.actualStartDate,
            actualEndDate: stage.actualEndDate,
            assignedDepartment: stage.assignedDepartment,
            assignedEmployeeName: stage.assignedEmployeeName,
            documents: order.documents,
            comments: order.timeline.filter((c) => c.stageName === stage.name),
          });
        }
      }
    }
  }

  return tasks;
}

export interface UpdateStagePayload {
  orderId: string;
  itemId: string;
  stageId: string;
  status: StageStatus;
  comment?: string;
  isClientVisible?: boolean;
  authorName: string;
}

export async function updateStageStatus(payload: UpdateStagePayload): Promise<void> {
  await delay(350);
  const order = ADMIN_ORDERS.find((o) => o.id === payload.orderId);
  if (!order) throw new Error('Заказ не найден');

  const item = order.items.find((i) => i.id === payload.itemId);
  if (!item) throw new Error('Изделие не найдено');

  const stage = item.stages.find((s) => s.id === payload.stageId);
  if (!stage) throw new Error('Этап не найден');

  const todayStr = new Date().toISOString().split('T')[0];
  const nowFormatted = new Date().toLocaleString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  stage.status = payload.status;

  if (payload.status === 'in_progress' && !stage.actualStartDate) {
    stage.actualStartDate = todayStr;
  }
  if (payload.status === 'completed') {
    if (!stage.actualStartDate) stage.actualStartDate = todayStr;
    stage.actualEndDate = todayStr;
  }

  if (payload.comment && payload.comment.trim()) {
    order.timeline.unshift({
      id: `comm-${Date.now()}`,
      stageName: stage.name,
      authorName: payload.authorName,
      createdAt: nowFormatted,
      text: payload.comment.trim(),
      isClientVisible: Boolean(payload.isClientVisible),
    });
  }

  // Автоматический пересчет состояния заказа на основе состояний этапов (ТЗ п. 1.3)
  const allStages = order.items.flatMap((it) => it.stages);
  const hasRevision = allStages.some((s) => s.status === 'revision');
  const allCompleted = allStages.every((s) => s.status === 'completed');
  const anyStarted = allStages.some((s) => s.status === 'in_progress' || s.status === 'completed');

  if (hasRevision) {
    // Если есть доработка, заказ остается в производстве, но фиксируется инцидент
    order.status = 'in_production';
  } else if (allCompleted) {
    order.status = 'ready_for_delivery';
  } else if (anyStarted) {
    order.status = 'in_production';
  }
}