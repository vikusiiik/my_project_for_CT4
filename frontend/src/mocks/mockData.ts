import type { 
  ProjectItem, 
  ClientOrderView, 
  AdminOrder, 
  Client, 
  Employee 
} from '../types';

export const MOCK_CLIENTS: Client[] = [
  {
    id: 'cli-1',
    name: 'ИП Воронов А. С.',
    phone: '+7 (910) 240-55-11',
    email: 'voronov.mebel@mail.ru',
    category: 'legal',
  },
  {
    id: 'cli-2',
    name: 'Смирнова Елена Викторовна',
    phone: '+7 (905) 650-88-22',
    email: 'elena.smirnova@gmail.com',
    category: 'individual',
  },
];

export const MOCK_EMPLOYEES: Employee[] = [
  { id: 'emp-1', name: 'Дмитрий Кузнецов', department: 'Столярный цех', role: 'Старший мастер' },
  { id: 'emp-2', name: 'Алексей Попов', department: 'Малярный цех', role: 'Маляр-технолог' },
  { id: 'emp-3', name: 'Сергей Ильин', department: 'Цех сборки и ОТК', role: 'Мастер ОТК' },
];

export let ADMIN_ORDERS: AdminOrder[] = [
  {
    id: 'ord-rec-1',
    orderNumber: 'ORD-2026-108',
    type: 'custom',
    client: MOCK_CLIENTS[0],
    orderDate: '2026-10-25',
    agreedDeliveryDate: '2026-11-20',
    status: 'in_production',
    totalAmount: 345000,
    accessToken: 'token-alpha-77',
    tokenExpiresAt: '2026-12-31T23:59:59Z',
    isRevoked: false,
    items: [
      {
        id: 'item-1',
        name: 'Кухонный остров со столешницей из массива',
        quantity: 1,
        unitPrice: 215000,
        totalPrice: 215000,
        dimensions: '900 x 2400 x 1000 мм',
        materials: 'Массив дуба, тонировка "Орех", фурнитура Blum',
        stages: [
          {
            id: 'stg-1',
            name: 'Распил и калибровка слэбов',
            sequence: 1,
            status: 'completed',
            planStartDate: '2026-10-26',
            planEndDate: '2026-10-28',
            actualStartDate: '2026-10-26',
            actualEndDate: '2026-10-28',
            assignedDepartment: 'Столярный цех',
            assignedEmployeeName: 'Дмитрий Кузнецов',
          },
          {
            id: 'stg-2',
            name: 'Фрезеровка пазов и склейка щита',
            sequence: 2,
            status: 'completed',
            planStartDate: '2026-10-29',
            planEndDate: '2026-11-02',
            actualStartDate: '2026-10-29',
            actualEndDate: '2026-11-03',
            assignedDepartment: 'Столярный цех',
            assignedEmployeeName: 'Дмитрий Кузнецов',
          },
          {
            id: 'stg-3',
            name: 'Шлифовка и покрытие маслом в 2 слоя',
            sequence: 3,
            status: 'in_progress',
            planStartDate: '2026-11-04',
            planEndDate: '2026-11-10',
            actualStartDate: '2026-11-04',
            assignedDepartment: 'Малярный цех',
            assignedEmployeeName: 'Алексей Попов',
          },
          {
            id: 'stg-4',
            name: 'Контрольная сборка и упаковка',
            sequence: 4,
            status: 'pending',
            planStartDate: '2026-11-11',
            planEndDate: '2026-11-15',
            assignedDepartment: 'Цех сборки и ОТК',
            assignedEmployeeName: 'Сергей Ильин',
          },
        ],
      },
      {
        id: 'item-2',
        name: 'Навесные шкафы с матовым стеклом',
        quantity: 3,
        unitPrice: 43333,
        totalPrice: 130000,
        dimensions: '720 x 800 x 350 мм',
        materials: 'МДФ эмаль RAL 9003, закаленное стекло Optiwhite',
        stages: [
          {
            id: 'stg-5',
            name: 'Раскрой плит и присадка фурнитуры',
            sequence: 1,
            status: 'completed',
            planStartDate: '2026-10-28',
            planEndDate: '2026-11-01',
            actualStartDate: '2026-10-28',
            actualEndDate: '2026-11-01',
            assignedDepartment: 'Столярный цех',
            assignedEmployeeName: 'Дмитрий Кузнецов',
          },
          {
            id: 'stg-6',
            name: 'Грунтовка и покраска фасадов эмалью',
            sequence: 2,
            status: 'revision', // ТРЕБУЕТ ДОРАБОТКИ
            planStartDate: '2026-11-02',
            planEndDate: '2026-11-06',
            actualStartDate: '2026-11-02',
            assignedDepartment: 'Малярный цех',
            assignedEmployeeName: 'Алексей Попов',
          },
          {
            id: 'stg-7',
            name: 'Установка петель и финальная сборка',
            sequence: 3,
            status: 'pending',
            planStartDate: '2026-11-08',
            planEndDate: '2026-11-12',
            assignedDepartment: 'Цех сборки и ОТК',
            assignedEmployeeName: 'Сергей Ильин',
          },
        ],
      },
    ],
    documents: [
      {
        id: 'doc-1',
        title: 'Утвержденный дизайн-проект и 3D-рендеры',
        type: 'render',
        fileSize: '8.4 МБ',
        uploadDate: '2026-10-25',
        isClientVisible: true,
        downloadUrl: '#',
      },
      {
        id: 'doc-2',
        title: 'Спецификация материалов и карта отделки',
        type: 'specification',
        fileSize: '1.2 МБ',
        uploadDate: '2026-10-26',
        isClientVisible: true,
        downloadUrl: '#',
      },
      {
        id: 'doc-3',
        title: 'Внутренняя технологическая карта присадки (ЦЕХ)',
        type: 'drawing',
        fileSize: '3.1 МБ',
        uploadDate: '2026-10-27',
        isClientVisible: false,
        downloadUrl: '#',
      },
    ],
    timeline: [
      {
        id: 'com-1',
        stageName: 'Распил и калибровка слэбов',
        authorName: 'Дмитрий Кузнецов',
        createdAt: '2026-10-28 16:30',
        text: 'Слэбы дуба откалиброваны без скрытых сучков, геометрия идеальная.',
        isClientVisible: true,
      },
      {
        id: 'com-2',
        stageName: 'Грунтовка и покраска фасадов эмалью',
        authorName: 'Алексей Попов',
        createdAt: '2026-11-06 11:15',
        text: 'Повторный цикл нанесения финишного матового лака для равномерной шагрени.',
        isClientVisible: true,
      },
      {
        id: 'com-3',
        stageName: 'Грунтовка и покраска фасадов эмалью',
        authorName: 'Сергей Ильин (ОТК)',
        createdAt: '2026-11-06 09:30',
        text: 'Служебная заметка: на одном фасаде обнаружена соринка, отправлен на перешлифовку.',
        isClientVisible: false,
      },
    ],
  },
  {
    id: 'ord-rec-2',
    orderNumber: 'ORD-2026-114',
    type: 'standard',
    client: MOCK_CLIENTS[1],
    orderDate: '2026-11-01',
    agreedDeliveryDate: '2026-11-10',
    status: 'ready_for_delivery',
    totalAmount: 118000,
    accessToken: 'token-beta-12',
    tokenExpiresAt: '2026-12-01T00:00:00Z',
    isRevoked: false,
    items: [
      {
        id: 'item-3',
        name: 'Обеденный стол "Нордик"',
        quantity: 1,
        unitPrice: 118000,
        totalPrice: 118000,
        dimensions: '750 x 1800 x 900 мм',
        materials: 'Массив ясеня, матовый лак, металлическое подстолье',
        stages: [
          {
            id: 'stg-8',
            name: 'Сборка и финишная проверка ОТК',
            sequence: 1,
            status: 'completed',
            planStartDate: '2026-11-02',
            planEndDate: '2026-11-07',
            actualStartDate: '2026-11-02',
            actualEndDate: '2026-11-07',
            assignedDepartment: 'Цех сборки и ОТК',
            assignedEmployeeName: 'Сергей Ильин',
          },
        ],
      },
    ],
    documents: [],
    timeline: [],
  },
];

// Для клиентского портала генерируем представление из ADMIN_ORDERS
export const MOCK_CLIENT_ORDERS: ClientOrderView[] = ADMIN_ORDERS.map((o) => ({
  orderNumber: o.orderNumber,
  accessToken: o.accessToken,
  tokenExpiresAt: o.tokenExpiresAt,
  isRevoked: o.isRevoked,
  orderDate: o.orderDate,
  agreedDeliveryDate: o.agreedDeliveryDate,
  status: o.status,
  items: o.items.map((it) => ({
    id: it.id,
    name: it.name,
    quantity: it.quantity,
    dimensions: it.dimensions,
    materials: it.materials,
    stages: it.stages.map((st) => ({
      id: st.id,
      name: st.name,
      sequence: st.sequence,
      status: st.status,
      planStartDate: st.planStartDate,
      planEndDate: st.planEndDate,
      actualStartDate: st.actualStartDate,
      actualEndDate: st.actualEndDate,
    })),
  })),
  documents: o.documents,
  timeline: o.timeline.map((t) => ({
    id: t.id,
    stageName: t.stageName,
    authorRole: t.authorName,
    createdAt: t.createdAt,
    text: t.text,
    isClientVisible: t.isClientVisible,
  })),
}));

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'prj-1',
    title: 'Настройка Docker-окружения',
    description: 'Конфигурация multi-stage сборки с Vite, React 19 и Nginx.',
    status: 'completed',
    priority: 'high',
    updatedAt: '2026-11-08',
  },
];

// ============================================================================
// ДОПОЛНИТЕЛЬНЫЕ КЛИЕНТЫ
// ============================================================================

const additionalClients: Client[] = [
  {
    id: 'cli-3',
    name: 'Стукалова Виктория Сергеевна',
    phone: '+7 (900) 000-00-03',
    email: 'stukalova.victoria@example.com',
    category: 'individual',
  },
  {
    id: 'cli-4',
    name: 'Морозов Андрей Павлович',
    phone: '+7 (900) 000-00-04',
    email: 'morozov.andrey@example.com',
    category: 'individual',
  },
  {
    id: 'cli-5',
    name: 'ООО «Уютный интерьер»',
    phone: '+7 (900) 000-00-05',
    email: 'office@example.com',
    category: 'legal',
  },
];

MOCK_CLIENTS.push(...additionalClients);

// ============================================================================
// ДОПОЛНИТЕЛЬНЫЕ ЗАКАЗЫ
// ============================================================================

const additionalOrders: AdminOrder[] = [
  // --------------------------------------------------------------------------
  // Стукалова Виктория Сергеевна — заказ в производстве
  // --------------------------------------------------------------------------
  {
    id: 'ord-rec-3',
    orderNumber: 'ORD-2026-115',
    type: 'custom',
    client: additionalClients[0]!,
    orderDate: '2026-10-15',
    agreedDeliveryDate: '2026-11-08',
    status: 'in_production',
    totalAmount: 186000,

    accessToken: 'token-victoria-115',
    tokenExpiresAt: '2026-11-08T23:59:59+03:00',
    isRevoked: false,

    items: [
      {
        id: 'item-4',
        name: 'Шкаф-купе «Линия»',
        quantity: 1,
        unitPrice: 186000,
        totalPrice: 186000,
        dimensions: '2600 x 2400 x 650 мм',
        materials:
          'ЛДСП Дуб Сонома, зеркальные фасады, алюминиевый профиль',
        stages: [
          {
            id: 'stg-9',
            name: 'Раскрой деталей шкафа',
            sequence: 1,
            status: 'completed',
            planStartDate: '2026-10-16',
            planEndDate: '2026-10-20',
            actualStartDate: '2026-10-16',
            actualEndDate: '2026-10-20',
            assignedDepartment: 'Столярный цех',
            assignedEmployeeName: 'Дмитрий Кузнецов',
          },
          {
            id: 'stg-10',
            name: 'Кромление и присадка деталей',
            sequence: 2,
            status: 'completed',
            planStartDate: '2026-10-21',
            planEndDate: '2026-10-26',
            actualStartDate: '2026-10-21',
            actualEndDate: '2026-10-27',
            assignedDepartment: 'Столярный цех',
            assignedEmployeeName: 'Дмитрий Кузнецов',
          },
          {
            id: 'stg-11',
            name: 'Сборка корпуса и установка направляющих',
            sequence: 3,
            status: 'completed',
            planStartDate: '2026-10-28',
            planEndDate: '2026-11-03',
            actualStartDate: '2026-10-28',
            actualEndDate: '2026-11-03',
            assignedDepartment: 'Цех сборки и ОТК',
            assignedEmployeeName: 'Сергей Ильин',
          },
          {
            id: 'stg-12',
            name: 'Регулировка дверей и упаковка',
            sequence: 4,
            status: 'in_progress',
            planStartDate: '2026-11-04',
            planEndDate: '2026-11-08',
            actualStartDate: '2026-11-04',
            assignedDepartment: 'Цех сборки и ОТК',
            assignedEmployeeName: 'Сергей Ильин',
          },
        ],
      },
    ],

    documents: [
      {
        id: 'doc-4',
        title: 'Согласованный эскиз шкафа-купе «Линия»',
        type: 'drawing',
        fileSize: '2.4 МБ',
        uploadDate: '2026-10-15',
        isClientVisible: true,
        downloadUrl: '#',
      },
      {
        id: 'doc-5',
        title: 'Внутренняя карта раскроя шкафа',
        type: 'specification',
        fileSize: '0.8 МБ',
        uploadDate: '2026-10-16',
        isClientVisible: false,
        downloadUrl: '#',
      },
    ],

    timeline: [
      {
        id: 'com-4',
        stageName: 'Регулировка дверей и упаковка',
        authorName: 'Сергей Ильин',
        createdAt: '2026-11-08 10:00',
        text: 'Выполняется окончательная регулировка дверей перед упаковкой.',
        isClientVisible: true,
      },
      {
        id: 'com-5',
        stageName: 'Кромление и присадка деталей',
        authorName: 'Дмитрий Кузнецов',
        createdAt: '2026-10-27 15:30',
        text: 'Обработка деталей завершена. Комплект передан на сборку.',
        isClientVisible: true,
      },
      {
        id: 'com-6',
        stageName: 'Регулировка дверей и упаковка',
        authorName: 'Сергей Ильин',
        createdAt: '2026-11-07 14:20',
        text: 'Служебная заметка: проверить комплектность крепежа перед упаковкой.',
        isClientVisible: false,
      },
    ],
  },

  // --------------------------------------------------------------------------
  // Морозов Андрей Павлович — завершенный заказ
  // --------------------------------------------------------------------------
  {
    id: 'ord-rec-4',
    orderNumber: 'ORD-2026-116',
    type: 'standard',
    client: additionalClients[1]!,
    orderDate: '2026-09-01',
    agreedDeliveryDate: '2026-09-25',
    status: 'completed',
    totalAmount: 96000,

    accessToken: 'token-morozov-116',
    tokenExpiresAt: '2026-11-08T23:59:59+03:00',
    isRevoked: false,

    items: [
      {
        id: 'item-5',
        name: 'Комод «Сканди»',
        quantity: 2,
        unitPrice: 48000,
        totalPrice: 96000,
        dimensions: '900 x 1200 x 450 мм',
        materials:
          'МДФ эмаль белая, ножки из массива бука, направляющие полного выдвижения',
        stages: [
          {
            id: 'stg-13',
            name: 'Раскрой и подготовка деталей комода',
            sequence: 1,
            status: 'completed',
            planStartDate: '2026-09-02',
            planEndDate: '2026-09-06',
            actualStartDate: '2026-09-02',
            actualEndDate: '2026-09-06',
            assignedDepartment: 'Столярный цех',
            assignedEmployeeName: 'Дмитрий Кузнецов',
          },
          {
            id: 'stg-14',
            name: 'Грунтовка и окрашивание фасадов комода',
            sequence: 2,
            status: 'completed',
            planStartDate: '2026-09-07',
            planEndDate: '2026-09-15',
            actualStartDate: '2026-09-07',
            actualEndDate: '2026-09-14',
            assignedDepartment: 'Малярный цех',
            assignedEmployeeName: 'Алексей Попов',
          },
          {
            id: 'stg-15',
            name: 'Сборка комодов и установка ящиков',
            sequence: 3,
            status: 'completed',
            planStartDate: '2026-09-16',
            planEndDate: '2026-09-21',
            actualStartDate: '2026-09-16',
            actualEndDate: '2026-09-21',
            assignedDepartment: 'Цех сборки и ОТК',
            assignedEmployeeName: 'Сергей Ильин',
          },
          {
            id: 'stg-16',
            name: 'Проверка комплектности и упаковка комодов',
            sequence: 4,
            status: 'completed',
            planStartDate: '2026-09-22',
            planEndDate: '2026-09-24',
            actualStartDate: '2026-09-22',
            actualEndDate: '2026-09-24',
            assignedDepartment: 'Цех сборки и ОТК',
            assignedEmployeeName: 'Сергей Ильин',
          },
        ],
      },
    ],

    documents: [
      {
        id: 'doc-6',
        title: 'Спецификация комода «Сканди»',
        type: 'specification',
        fileSize: '1.1 МБ',
        uploadDate: '2026-09-01',
        isClientVisible: true,
        downloadUrl: '#',
      },
      {
        id: 'doc-7',
        title: 'Акт передачи двух комодов',
        type: 'act',
        fileSize: '0.5 МБ',
        uploadDate: '2026-09-25',
        isClientVisible: true,
        downloadUrl: '#',
      },
    ],

    timeline: [
      {
        id: 'com-7',
        stageName: 'Проверка комплектности и упаковка комодов',
        authorName: 'Сергей Ильин',
        createdAt: '2026-09-24 16:00',
        text: 'Оба комода проверены и упакованы. Производственные работы завершены.',
        isClientVisible: true,
      },
      {
        id: 'com-8',
        stageName: 'Грунтовка и окрашивание фасадов комода',
        authorName: 'Алексей Попов',
        createdAt: '2026-09-14 15:00',
        text: 'Окрашивание завершено. Фасады переданы на сборочный участок.',
        isClientVisible: true,
      },
    ],
  },

  // --------------------------------------------------------------------------
  // ООО «Уютный интерьер» — заказ с доработкой и просрочкой
  // --------------------------------------------------------------------------
  {
    id: 'ord-rec-5',
    orderNumber: 'ORD-2026-117',
    type: 'custom',
    client: additionalClients[2]!,
    orderDate: '2026-10-01',
    agreedDeliveryDate: '2026-11-08',
    status: 'in_production',
    totalAmount: 264000,

    accessToken: 'token-interior-117',
    tokenExpiresAt: '2026-11-08T23:59:59+03:00',
    isRevoked: false,

    items: [
      {
        id: 'item-6',
        name: 'Стеллаж для выставочного зала «Модуль»',
        quantity: 4,
        unitPrice: 66000,
        totalPrice: 264000,
        dimensions: '2200 x 1000 x 400 мм',
        materials:
          'МДФ шпон дуба, металлический каркас, матовое защитное покрытие',
        stages: [
          {
            id: 'stg-17',
            name: 'Раскрой полок и подготовка каркасов',
            sequence: 1,
            status: 'completed',
            planStartDate: '2026-10-02',
            planEndDate: '2026-10-12',
            actualStartDate: '2026-10-02',
            actualEndDate: '2026-10-12',
            assignedDepartment: 'Столярный цех',
            assignedEmployeeName: 'Дмитрий Кузнецов',
          },
          {
            id: 'stg-18',
            name: 'Шпонирование и шлифовка полок',
            sequence: 2,
            status: 'completed',
            planStartDate: '2026-10-13',
            planEndDate: '2026-10-22',
            actualStartDate: '2026-10-13',
            actualEndDate: '2026-10-23',
            assignedDepartment: 'Столярный цех',
            assignedEmployeeName: 'Дмитрий Кузнецов',
          },
          {
            id: 'stg-19',
            name: 'Нанесение защитного покрытия стеллажей',
            sequence: 3,
            status: 'revision',
            planStartDate: '2026-10-24',
            planEndDate: '2026-11-03',
            actualStartDate: '2026-10-24',
            assignedDepartment: 'Малярный цех',
            assignedEmployeeName: 'Алексей Попов',
          },
          {
            id: 'stg-20',
            name: 'Сборка стеллажей и упаковка',
            sequence: 4,
            status: 'pending',
            planStartDate: '2026-11-04',
            planEndDate: '2026-11-08',
            assignedDepartment: 'Цех сборки и ОТК',
            assignedEmployeeName: 'Сергей Ильин',
          },
        ],
      },
    ],

    documents: [
      {
        id: 'doc-8',
        title: 'Согласованный проект стеллажей для выставочного зала',
        type: 'render',
        fileSize: '4.2 МБ',
        uploadDate: '2026-10-01',
        isClientVisible: true,
        downloadUrl: '#',
      },
      {
        id: 'doc-9',
        title: 'Спецификация материалов стеллажей',
        type: 'specification',
        fileSize: '1.3 МБ',
        uploadDate: '2026-10-02',
        isClientVisible: true,
        downloadUrl: '#',
      },
      {
        id: 'doc-10',
        title: 'Внутренняя карта обработки полок',
        type: 'drawing',
        fileSize: '0.9 МБ',
        uploadDate: '2026-10-03',
        isClientVisible: false,
        downloadUrl: '#',
      },
    ],

    timeline: [
      {
        id: 'com-9',
        stageName: 'Нанесение защитного покрытия стеллажей',
        authorName: 'Алексей Попов',
        createdAt: '2026-11-06 11:30',
        text: 'Выполняется дополнительная обработка покрытия для получения равномерного оттенка.',
        isClientVisible: true,
      },
      {
        id: 'com-10',
        stageName: 'Нанесение защитного покрытия стеллажей',
        authorName: 'Алексей Попов',
        createdAt: '2026-11-05 09:15',
        text: 'Причина доработки: обнаружена неравномерность покрытия на двух полках. Требуется повторная шлифовка и нанесение защитного слоя.',
        isClientVisible: false,
      },
      {
        id: 'com-11',
        stageName: 'Шпонирование и шлифовка полок',
        authorName: 'Дмитрий Кузнецов',
        createdAt: '2026-10-23 16:10',
        text: 'Шпонирование завершено. Подготовленные детали переданы на отделку.',
        isClientVisible: true,
      },
    ],
  },
];

ADMIN_ORDERS.push(...additionalOrders);

// ============================================================================
// ДОБАВЛЯЕМ НОВЫЕ ЗАКАЗЫ В СУЩЕСТВУЮЩИЙ КЛИЕНТСКИЙ MOCK
// ============================================================================

MOCK_CLIENT_ORDERS.push(
  ...additionalOrders.map((order) => ({
    orderNumber: order.orderNumber,
    accessToken: order.accessToken,
    tokenExpiresAt: order.tokenExpiresAt,
    isRevoked: order.isRevoked,
    orderDate: order.orderDate,
    agreedDeliveryDate: order.agreedDeliveryDate,
    status: order.status,

    items: order.items.map((item) => ({
      id: item.id,
      name: item.name,
      quantity: item.quantity,
      dimensions: item.dimensions,
      materials: item.materials,

      stages: item.stages.map((stage) => ({
        id: stage.id,
        name: stage.name,
        sequence: stage.sequence,
        status: stage.status,
        planStartDate: stage.planStartDate,
        planEndDate: stage.planEndDate,
        ...(stage.actualStartDate
          ? { actualStartDate: stage.actualStartDate }
          : {}),
        ...(stage.actualEndDate
          ? { actualEndDate: stage.actualEndDate }
          : {}),
      })),
    })),

    documents: order.documents,

    timeline: order.timeline.map((comment) => ({
      id: comment.id,
      stageName: comment.stageName,
      authorRole: 'Производство',
      createdAt: comment.createdAt,
      text: comment.text,
      isClientVisible: comment.isClientVisible,
    })),
  })),
);