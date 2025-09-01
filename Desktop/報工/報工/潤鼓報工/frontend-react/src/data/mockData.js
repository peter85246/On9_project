// 模擬資料 - 對應資料庫欄位結構

// 製程範本資料 (對應 product_process_templates 表)
export const mockProductProcessTemplates = [
  {
    id: 1,
    product_number: "PCC02NCZAH7B-45.0-41.1",
    produce_code: "A3581",
    product_name: "蝸峰腳料頭-尖頭(D45x41.1L)",
    process_name: "CNC車床加工",
    process_sequence: 10,
    station_type: "工作站",
    station_number: "CNC01",
    station_name: "CNC車床加工",
    work_name: "車外徑、鑽孔",
    estimated_minutes: 120,
    scheduled_operator_id: 2,
    cost: 50
  },
  {
    id: 2,
    product_number: "PCC02NCZAH7B-45.0-41.1",
    produce_code: "A3581",
    product_name: "蝸峰腳料頭-尖頭(D45x41.1L)",
    process_name: "拋光",
    process_sequence: 20,
    station_type: "工作站",
    station_number: "R01",
    station_name: "拋光",
    work_name: "倒角、穿孔、拋光",
    estimated_minutes: 60,
    scheduled_operator_id: 3,
    cost: 30
  }
];

// 員工資料 (對應 employees 表) - 完整23個員工資料
export const mockEmployees = [
  {
    user_id: 1,
    is_deleted: 0,
    user_name: "Manager",
    account: "admin",
    password: "c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=",
    permission: 0,
    department: "管理部",
    email: "admin@tungsan.com",
    creation_time: "2025-08-07T02:15:56.137Z",
    update_time: null,
    last_login_time: "2025-08-22T08:30:00.000Z"
  },
  {
    user_id: 2,
    is_deleted: 0,
    user_name: "劉義春",
    account: "199101",
    password: "c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=",
    permission: 0,
    department: "生產部",
    email: "liu.yichun@tungsan.com",
    creation_time: "2025-08-07T02:15:56.137Z",
    update_time: null,
    last_login_time: "2025-08-21T16:45:00.000Z"
  },
  {
    user_id: 3,
    is_deleted: 0,
    user_name: "羅佧",
    account: "200401",
    password: "c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=",
    permission: 0,
    department: "生產部",
    email: "luo.bi@tungsan.com",
    creation_time: "2025-08-07T02:15:56.137Z",
    update_time: null,
    last_login_time: "2025-08-21T18:20:00.000Z"
  },
  {
    user_id: 4,
    is_deleted: 0,
    user_name: "余佳臻",
    account: "200901",
    password: "c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=",
    permission: 0,
    department: "品管部",
    email: "yu.jiazhen@tungsan.com",
    creation_time: "2025-08-07T02:15:56.137Z",
    update_time: null,
    last_login_time: "2025-08-21T17:30:00.000Z"
  },
  {
    user_id: 5,
    is_deleted: 0,
    user_name: "洪立祥",
    account: "201001",
    password: "c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=",
    permission: 0,
    department: "生產部",
    email: "hong.lixiang@tungsan.com",
    creation_time: "2025-08-07T02:15:56.137Z",
    update_time: null,
    last_login_time: "2025-08-22T07:15:00.000Z"
  },
  {
    user_id: 6,
    is_deleted: 0,
    user_name: "鍾政興",
    account: "201101",
    password: "c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=",
    permission: 0,
    department: "生產部",
    email: "zhong.zhengxing@tungsan.com",
    creation_time: "2025-08-07T02:15:56.137Z",
    update_time: null,
    last_login_time: "2025-08-21T19:00:00.000Z"
  },
  {
    user_id: 7,
    is_deleted: 0,
    user_name: "余祥賓",
    account: "201401",
    password: "c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=",
    permission: 0,
    department: "生產部",
    email: "yu.xiangbin@tungsan.com",
    creation_time: "2025-08-07T02:15:56.137Z",
    update_time: null,
    last_login_time: "2025-08-21T14:20:00.000Z"
  },
  {
    user_id: 8,
    is_deleted: 0,
    user_name: "許准瑋",
    account: "201403",
    password: "c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=",
    permission: 0,
    department: "生產部",
    email: "xu.zhunwei@tungsan.com",
    creation_time: "2025-08-07T02:15:56.137Z",
    update_time: null,
    last_login_time: "2025-08-21T15:45:00.000Z"
  },
  {
    user_id: 9,
    is_deleted: 0,
    user_name: "許惟然",
    account: "201501",
    password: "c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=",
    permission: 0,
    department: "技術部",
    email: "xu.weiran@tungsan.com",
    creation_time: "2025-08-07T02:15:56.137Z",
    update_time: null,
    last_login_time: "2025-08-22T09:10:00.000Z"
  },
  {
    user_id: 10,
    is_deleted: 0,
    user_name: "余祥瑋",
    account: "201701",
    password: "c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=",
    permission: 0,
    department: "生產部",
    email: "yu.xiangwei@tungsan.com",
    creation_time: "2025-08-07T02:15:56.137Z",
    update_time: null,
    last_login_time: "2025-08-21T13:25:00.000Z"
  },
  {
    user_id: 11,
    is_deleted: 0,
    user_name: "戴雯婷",
    account: "201704",
    password: "c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=",
    permission: 0,
    department: "品管部",
    email: "dai.wenting@tungsan.com",
    creation_time: "2025-08-07T02:15:56.137Z",
    update_time: null,
    last_login_time: "2025-08-21T16:00:00.000Z"
  },
  {
    user_id: 12,
    is_deleted: 0,
    user_name: "林怡婷",
    account: "202002",
    password: "c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=",
    permission: 0,
    department: "品管部",
    email: "lin.yiting@tungsan.com",
    creation_time: "2025-08-07T02:15:56.137Z",
    update_time: null,
    last_login_time: "2025-08-22T08:45:00.000Z"
  },
  {
    user_id: 13,
    is_deleted: 0,
    user_name: "王氏菊",
    account: "202101",
    password: "c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=",
    permission: 0,
    department: "生產部",
    email: "wang.shiju@tungsan.com",
    creation_time: "2025-08-07T02:15:56.137Z",
    update_time: null,
    last_login_time: "2025-08-21T17:50:00.000Z"
  },
  {
    user_id: 14,
    is_deleted: 0,
    user_name: "林淑玲",
    account: "202102",
    password: "c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=",
    permission: 0,
    department: "生產部",
    email: "lin.shuling@tungsan.com",
    creation_time: "2025-08-07T02:15:56.137Z",
    update_time: null,
    last_login_time: "2025-08-21T14:35:00.000Z"
  },
  {
    user_id: 15,
    is_deleted: 0,
    user_name: "阮世顯",
    account: "202105",
    password: "c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=",
    permission: 0,
    department: "技術部",
    email: "ruan.shixian@tungsan.com",
    creation_time: "2025-08-07T02:15:56.137Z",
    update_time: null,
    last_login_time: "2025-08-22T10:20:00.000Z"
  },
  {
    user_id: 16,
    is_deleted: 0,
    user_name: "黃治惟",
    account: "202201",
    password: "c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=",
    permission: 0,
    department: "生產部",
    email: "huang.zhiwei@tungsan.com",
    creation_time: "2025-08-07T02:15:56.137Z",
    update_time: null,
    last_login_time: "2025-08-21T18:15:00.000Z"
  },
  {
    user_id: 17,
    is_deleted: 0,
    user_name: "王泓鈞",
    account: "202202",
    password: "c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=",
    permission: 0,
    department: "生產部",
    email: "wang.hongjun@tungsan.com",
    creation_time: "2025-08-07T02:15:56.137Z",
    update_time: null,
    last_login_time: "2025-08-22T07:50:00.000Z"
  },
  {
    user_id: 18,
    is_deleted: 0,
    user_name: "張維真",
    account: "202305",
    password: "c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=",
    permission: 0,
    department: "品管部",
    email: "zhang.weizhen@tungsan.com",
    creation_time: "2025-08-07T02:15:56.137Z",
    update_time: null,
    last_login_time: "2025-08-21T15:30:00.000Z"
  },
  {
    user_id: 19,
    is_deleted: 0,
    user_name: "楊軒禎",
    account: "202501",
    password: "c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=",
    permission: 0,
    department: "生產部",
    email: "yang.xuanzhen@tungsan.com",
    creation_time: "2025-08-07T02:15:56.137Z",
    update_time: null,
    last_login_time: "2025-08-22T09:40:00.000Z"
  },
  {
    user_id: 20,
    is_deleted: 0,
    user_name: "劉季純",
    account: "202503",
    password: "c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=",
    permission: 0,
    department: "生產部",
    email: "liu.jichun@tungsan.com",
    creation_time: "2025-08-07T02:15:56.137Z",
    update_time: null,
    last_login_time: "2025-08-21T16:25:00.000Z"
  },
  {
    user_id: 21,
    is_deleted: 0,
    user_name: "康佳豪",
    account: "202504",
    password: "c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=",
    permission: 0,
    department: "技術部",
    email: "kang.jiahao@tungsan.com",
    creation_time: "2025-08-07T02:15:56.137Z",
    update_time: null,
    last_login_time: "2025-08-22T11:15:00.000Z"
  },
  {
    user_id: 22,
    is_deleted: 0,
    user_name: "林家禾",
    account: "202505",
    password: "c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=",
    permission: 0,
    department: "生產部",
    email: "lin.jiahe@tungsan.com",
    creation_time: "2025-08-07T02:15:56.137Z",
    update_time: null,
    last_login_time: "2025-08-21T13:40:00.000Z"
  },
  {
    user_id: 23,
    is_deleted: 0,
    user_name: "謝介雄",
    account: "202506",
    password: "c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=",
    permission: 0,
    department: "生產部",
    email: "xie.jiexiong@tungsan.com",
    creation_time: "2025-08-07T02:15:56.137Z",
    update_time: null,
    last_login_time: "2025-08-22T08:05:00.000Z"
  }
];

// 產品主檔 (對應 products 表)
export const mockProducts = [
  {
    product_code: "PACB5AQA7A-6.0-Q60.0-PA",
    product_name: "鐵氟龍D6管式內模(60度)",
    spec_description: "鐵氟龍D6管式內模(60度)",
    quantity: 0,
    standard_cost: 150.00,
    created_at: "2025-07-30T00:00:00.000Z",
    updated_at: "2025-07-30T00:00:00.000Z"
  },
  {
    product_code: "D20-34-OUTER",
    product_name: "D20外模(34度)",
    spec_description: "D20外模(34度)",
    quantity: 0,
    standard_cost: 220.00,
    created_at: "2025-07-30T00:00:00.000Z",
    updated_at: "2025-07-30T00:00:00.000Z"
  },
  {
    product_code: "PCC02NCZAH7B-45.0-41.1",
    product_name: "蝸峰腳料頭-尖頭(D45x41.1L)",
    spec_description: "蝸峰腳料頭-尖頭(D45x41.1L)",
    quantity: 0,
    standard_cost: 180.00,
    created_at: "2025-07-30T00:00:00.000Z",
    updated_at: "2025-07-30T00:00:00.000Z"
  }
];

// 訂單主表 (對應 purchase_orders 表)
export const mockPurchaseOrders = [
  {
    document_number: "202507300001",
    order_date: "2025-07-30",
    order_staff: "鍾政興",
    customer_number: "CUST001",
    customer_code: "MZ001",
    customer_name: "明源",
    notes: "急件處理",
    created_at: "2025-07-30T00:00:00.000Z",
    updated_at: "2025-07-30T00:00:00.000Z"
  },
  {
    document_number: "202507300002",
    order_date: "2025-07-30",
    order_staff: "劉義春",
    customer_number: "CUST002",
    customer_code: "JJ001",
    customer_name: "加三",
    notes: "標準製程",
    created_at: "2025-07-30T00:00:00.000Z",
    updated_at: "2025-07-30T00:00:00.000Z"
  },
  {
    document_number: "202507300003",
    order_date: "2025-07-30",
    order_staff: "余佳臻",
    customer_number: "CUST002",
    customer_code: "JJ001",
    customer_name: "加三",
    notes: "標準製程",
    created_at: "2025-07-30T00:00:00.000Z",
    updated_at: "2025-07-30T00:00:00.000Z"
  },
  {
    document_number: "202507300004",
    order_date: "2025-07-30",
    order_staff: "洪立祥",
    customer_number: "CUST002",
    customer_code: "JJ001",
    customer_name: "加三",
    notes: "標準製程",
    created_at: "2025-07-30T00:00:00.000Z",
    updated_at: "2025-07-30T00:00:00.000Z"
  },
  {
    document_number: "202507300005",
    order_date: "2025-07-30",
    order_staff: "鍾政興",
    customer_number: "CUST002",
    customer_code: "JJ001",
    customer_name: "加三",
    notes: "標準製程",
    created_at: "2025-07-30T00:00:00.000Z",
    updated_at: "2025-07-30T00:00:00.000Z"
  }
];

// 訂單明細 (對應 purchase_order_items 表)
export const mockPurchaseOrderItems = [
  {
    purchase_order_id: "202507300001",
    produce_code: "A3581",
    product_code: "PCC02NCZAH7B-45.0-41.1",
    product_name: "蝸峰腳料頭-尖頭(D45x41.1L)",
    product_specification: "蝸峰腳料頭-尖頭(D45x41.1L)",
    material1: "SUS420",
    material2: "拋光",
    quantity: 1,
    delivery_date: "2025-08-08",
    drawings: null,
    pending_quantity: 1,
    start_time: null,
    end_time: null,
    status: "進行中",
    produced_quantity: 0
  },
  {
    purchase_order_id: "202507300002",
    produce_code: "36227",
    product_code: "D20-34-OUTER",
    product_name: "D20外模(34度)",
    product_specification: "D20外模(34度)",
    material1: "SUS304",
    material2: "拋光",
    quantity: 10,
    delivery_date: "2025-08-28",
    drawings: null,
    pending_quantity: 0,
    start_time: "2025-08-20T08:00:00.000Z",
    end_time: "2025-08-20T16:00:00.000Z",
    status: "已完成",
    produced_quantity: 10
  },
  {
    purchase_order_id: "202507300003",
    produce_code: "36228",
    product_code: "D20-34-OUTER",
    product_name: "D20外模(34度)",
    product_specification: "D20外模(34度)",
    material1: "SUS304",
    material2: "拋光",
    quantity: 10,
    delivery_date: "2025-08-28",
    drawings: null,
    pending_quantity: 10,
    start_time: "2025-08-21T12:27:34.000Z",
    end_time: null,
    status: "進行中",
    produced_quantity: 0
  },
  {
    purchase_order_id: "202507300004",
    produce_code: "36229",
    product_code: "D20-34-OUTER",
    product_name: "D20外模(34度)",
    product_specification: "D20外模(34度)",
    material1: "SUS304",
    material2: "拋光",
    quantity: 10,
    delivery_date: "2025-08-28",
    drawings: null,
    pending_quantity: 10,
    start_time: null,
    end_time: null,
    status: "待生產",
    produced_quantity: 0
  },
  {
    purchase_order_id: "202507300005",
    produce_code: "36230",
    product_code: "D20-34-OUTER",
    product_name: "D20外模(34度)",
    product_specification: "D20外模(34度)",
    material1: "SUS304",
    material2: "拋光",
    quantity: 10,
    delivery_date: "2025-08-28",
    drawings: null,
    pending_quantity: 10,
    start_time: null,
    end_time: null,
    status: "待生產",
    produced_quantity: 0
  }
];

// 工單主表 (對應 works_orders 表)
export const mockWorksOrders = [
  {
    id: 1,
    purchase_order_id: "202507300001",
    produce_code: "A3581",
    batch_quantity: 1,
    start_time: "2025-08-21T12:27:29.000Z",
    end_time: null,
    status: "進行中",
    cost: 80,
    produced_quantity: 0,
    remarks: null,
    template_id: 1,
    created_at: "2025-07-30T00:00:00.000Z",
    updated_at: "2025-08-21T12:27:29.000Z"
  },
  {
    id: 2,
    purchase_order_id: "202507300002",
    produce_code: "36227",
    batch_quantity: 10,
    start_time: "2025-08-20T08:00:00.000Z",
    end_time: "2025-08-20T16:00:00.000Z",
    status: "已完成",
    cost: 500,
    produced_quantity: 10,
    remarks: null,
    template_id: null,
    created_at: "2025-07-30T00:00:00.000Z",
    updated_at: "2025-08-20T16:00:00.000Z"
  },
  {
    id: 3,
    purchase_order_id: "202507300003",
    produce_code: "36228",
    batch_quantity: 10,
    start_time: "2025-08-21T12:27:34.000Z",
    end_time: null,
    status: "進行中",
    cost: 500,
    produced_quantity: 0,
    remarks: null,
    template_id: null,
    created_at: "2025-07-30T00:00:00.000Z",
    updated_at: "2025-08-21T12:27:34.000Z"
  },
  {
    id: 4,
    purchase_order_id: "202507300004",
    produce_code: "36229",
    batch_quantity: 10,
    start_time: null,
    end_time: null,
    status: "待生產",
    cost: 500,
    produced_quantity: 0,
    remarks: null,
    template_id: null,
    created_at: "2025-07-30T00:00:00.000Z",
    updated_at: "2025-07-30T00:00:00.000Z"
  },
  {
    id: 5,
    purchase_order_id: "202507300005",
    produce_code: "36230",
    batch_quantity: 10,
    start_time: null,
    end_time: null,
    status: "待生產",
    cost: 500,
    produced_quantity: 0,
    remarks: null,
    template_id: null,
    created_at: "2025-07-30T00:00:00.000Z",
    updated_at: "2025-07-30T00:00:00.000Z"
  }
];

// 機台資料 (對應 machine 表)
export const mockMachine = [
  {
    machine_id: 1,
    machine_number: "A01",
    machine_name: "傳統車床低階加工",
    machine_type: "車床",
    location: "工廠A區",
    status: "正常",
    maintenance_date: null,
    next_maintenance_date: null,
    created_at: "2025-07-30T00:00:00.000Z",
    updated_at: "2025-07-30T00:00:00.000Z"
  },
  {
    machine_id: 2,
    machine_number: "A02",
    machine_name: "傳統車床-免對前斜專用機",
    machine_type: "車床",
    location: "工廠A區",
    status: "正常",
    maintenance_date: null,
    next_maintenance_date: null,
    created_at: "2025-07-30T00:00:00.000Z",
    updated_at: "2025-07-30T00:00:00.000Z"
  },
  {
    machine_id: 3,
    machine_number: "A05",
    machine_name: "傳統車床5度專用機",
    machine_type: "車床",
    location: "工廠A區",
    status: "正常",
    maintenance_date: null,
    next_maintenance_date: null,
    created_at: "2025-07-30T00:00:00.000Z",
    updated_at: "2025-07-30T00:00:00.000Z"
  },
  {
    machine_id: 4,
    machine_number: "R01",
    machine_name: "拋光機",
    machine_type: "拋光",
    location: "工廠R區",
    status: "正常",
    maintenance_date: null,
    next_maintenance_date: null,
    created_at: "2025-07-30T00:00:00.000Z",
    updated_at: "2025-07-30T00:00:00.000Z"
  },
  {
    machine_id: 5,
    machine_number: "CNC01",
    machine_name: "CNC車床加工機",
    machine_type: "CNC",
    location: "工廠C區",
    status: "正常",
    maintenance_date: null,
    next_maintenance_date: null,
    created_at: "2025-07-30T00:00:00.000Z",
    updated_at: "2025-07-30T00:00:00.000Z"
  },
  {
    machine_id: 6,
    machine_number: "CNC02",
    machine_name: "CNC銑床加工機",
    machine_type: "CNC",
    location: "工廠C區",
    status: "維修中",
    maintenance_date: "2025-08-21",
    next_maintenance_date: "2025-09-21",
    created_at: "2025-07-30T00:00:00.000Z",
    updated_at: "2025-08-21T00:00:00.000Z"
  }
];

// 工單製程明細 (對應 works_orders_processing 表)
export const mockWorksOrdersProcessing = [
  {
    id: 1,
    process_sequence: 10,
    works_order_id: 1,
    machine_id: 5,
    station_number: "CNC01",
    station_name: "CNC車床加工",
    start_time: "2025-08-21T12:27:29.000Z",
    end_time: null,
    status: "進行中",
    produced_quantity: 0,
    operator_id: 2,
    actual_hours: null,
    notes: null,
    task_description: "車外徑、鑽孔",
    drawings: null,
    inspection_tool: null,
    estimated_start_at: "2025-08-21T08:00:00.000Z",
    estimated_finish_at: "2025-08-21T16:00:00.000Z",
    scheduled_operator_id: 2,
    est_hours: 2,
    created_at: "2025-07-30T00:00:00.000Z",
    updated_at: "2025-08-21T12:27:29.000Z"
  },
  {
    id: 2,
    process_sequence: 20,
    works_order_id: 1,
    machine_id: 4,
    station_number: "R01",
    station_name: "拋光",
    start_time: null,
    end_time: null,
    status: "待生產",
    produced_quantity: 0,
    operator_id: null,
    actual_hours: null,
    notes: null,
    task_description: "倒角、穿孔、拋光",
    drawings: null,
    inspection_tool: null,
    estimated_start_at: "2025-08-21T16:00:00.000Z",
    estimated_finish_at: "2025-08-21T17:00:00.000Z",
    scheduled_operator_id: 3,
    est_hours: 1,
    created_at: "2025-07-30T00:00:00.000Z",
    updated_at: "2025-07-30T00:00:00.000Z"
  },
  {
    id: 3,
    process_sequence: 10,
    works_order_id: 2,
    machine_id: 5,
    station_number: "CNC01",
    station_name: "CNC車床加工",
    start_time: "2025-08-20T08:00:00.000Z",
    end_time: "2025-08-20T16:00:00.000Z",
    status: "已完成",
    produced_quantity: 10,
    operator_id: 2,
    actual_hours: 8,
    notes: "完成加工",
    task_description: "車外徑、鑽孔",
    drawings: null,
    inspection_tool: null,
    estimated_start_at: "2025-08-20T08:00:00.000Z",
    estimated_finish_at: "2025-08-20T16:00:00.000Z",
    scheduled_operator_id: 2,
    est_hours: 8,
    created_at: "2025-07-30T00:00:00.000Z",
    updated_at: "2025-08-20T16:00:00.000Z"
  },
  {
    id: 4,
    process_sequence: 10,
    works_order_id: 3,
    machine_id: 5,
    station_number: "CNC01",
    station_name: "CNC車床加工",
    start_time: "2025-08-21T12:27:34.000Z",
    end_time: null,
    status: "進行中",
    produced_quantity: 0,
    operator_id: 2,
    actual_hours: null,
    notes: null,
    task_description: "車外徑、鑽孔",
    drawings: null,
    inspection_tool: null,
    estimated_start_at: "2025-08-21T08:00:00.000Z",
    estimated_finish_at: "2025-08-21T16:00:00.000Z",
    scheduled_operator_id: 2,
    est_hours: 8,
    created_at: "2025-07-30T00:00:00.000Z",
    updated_at: "2025-08-21T12:27:34.000Z"
  }
];

// 報工紀錄 (對應 works_reporting_tracks 表)
export const mockWorksReportingTracks = [
  {
    id: 1,
    works_order_processing_id: 1,
    works_order_id: 1,
    operator_id: 2,
    action_type: "start",
    action_time: "2025-08-21T12:27:29.000Z",
    remarks: "開始CNC加工"
  },
  {
    id: 2,
    works_order_processing_id: 3,
    works_order_id: 2,
    operator_id: 2,
    action_type: "start",
    action_time: "2025-08-20T08:00:00.000Z",
    remarks: "開始CNC加工"
  },
  {
    id: 3,
    works_order_processing_id: 3,
    works_order_id: 2,
    operator_id: 2,
    action_type: "stop",
    action_time: "2025-08-20T16:00:00.000Z",
    remarks: "完成CNC加工"
  },
  {
    id: 4,
    works_order_processing_id: 4,
    works_order_id: 3,
    operator_id: 2,
    action_type: "start",
    action_time: "2025-08-21T12:27:34.000Z",
    remarks: "開始CNC加工"
  }
];

// 計算統計數據的函數
export const getStatistics = () => {
  const inProgressCount = mockWorksOrders.filter(order => order.status === '進行中').length;
  const completedCount = mockWorksOrders.filter(order => order.status === '已完成').length;
  const pendingCount = mockWorksOrders.filter(order => order.status === '待生產').length;
  const totalMachines = mockMachine.length;
  const totalEmployees = mockEmployees.length;
  const totalOrders = mockPurchaseOrders.length;
  const totalProducts = mockProducts.length;
  const activeMachines = mockMachine.filter(m => m.status === '正常').length;
  const maintenanceMachines = mockMachine.filter(m => m.status === '維修中').length;

  return {
    inProgress: inProgressCount,
    completed: completedCount,
    pending: pendingCount,
    totalMachines: totalMachines,
    totalEmployees: totalEmployees,
    totalOrders: totalOrders,
    totalProducts: totalProducts,
    activeMachines: activeMachines,
    maintenanceMachines: maintenanceMachines
  };
};

// 取得工單列表資料 (結合多個表的資料)
export const getWorkOrdersList = () => {
  return mockWorksOrders.map(workOrder => {
    const orderItem = mockPurchaseOrderItems.find(item => 
      item.purchase_order_id === workOrder.purchase_order_id && 
      item.produce_code === workOrder.produce_code
    );
    const purchaseOrder = mockPurchaseOrders.find(order => 
      order.document_number === workOrder.purchase_order_id
    );

    return {
      id: workOrder.id,
      purchase_order_id: workOrder.purchase_order_id,
      produce_code: workOrder.produce_code,
      product_name: orderItem?.product_name || 'N/A',
      product_specification: orderItem?.product_specification || 'N/A',
      customer_name: purchaseOrder?.customer_name || 'N/A',
      material1: orderItem?.material1 || 'N/A',
      material2: orderItem?.material2 || '',
      status: workOrder.status,
      progress: workOrder.batch_quantity > 0 ? 
        Math.round((workOrder.produced_quantity / workOrder.batch_quantity) * 100) : 0,
      batch_quantity: workOrder.batch_quantity,
      produced_quantity: workOrder.produced_quantity,
      start_time: workOrder.start_time,
      end_time: workOrder.end_time,
      order_date: purchaseOrder?.order_date || null,
      delivery_date: orderItem?.delivery_date || null,
      // cost: workOrder.cost, // 移除工單成本欄位
      remarks: workOrder.remarks
    };
  });
};

// 取得所有報工追蹤記錄（結合員工資訊）
export const getAllReportingTracks = () => {
  return mockWorksReportingTracks.map(track => {
    const operator = mockEmployees.find(emp => emp.user_id === track.operator_id);
    const workOrderProcessing = mockWorksOrdersProcessing.find(wop => wop.id === track.works_order_processing_id);
    const workOrder = mockWorksOrders.find(wo => wo.id === track.works_order_id);
    const purchaseOrderItem = mockPurchaseOrderItems.find(poi => 
      poi.purchase_order_id === workOrder?.purchase_order_id
    );
    
    return {
      id: track.id,
      works_order_processing_id: track.works_order_processing_id,
      works_order_id: track.works_order_id,
      operator_id: track.operator_id,
      operator_name: operator?.user_name || 'N/A',
      operator_account: operator?.account || 'N/A',
      action_type: track.action_type,
      action_time: track.action_time,
      remarks: track.remarks,
      station_name: workOrderProcessing?.station_name || 'N/A',
      product_name: purchaseOrderItem?.product_name || 'N/A',
      purchase_order_id: workOrder?.purchase_order_id || 'N/A'
    };
  });
};

// 取得所有員工列表
export const getAllEmployees = () => {
  return mockEmployees.map(employee => ({
    user_id: employee.user_id,
    user_name: employee.user_name,
    account: employee.account,
    permission: employee.permission,
    department: employee.department,
    email: employee.email,
    creation_time: employee.creation_time,
    last_login_time: employee.last_login_time,
    is_deleted: employee.is_deleted
  }));
};

// 取得所有機台列表
export const getAllMachines = () => {
  return mockMachine.map(machine => ({
    machine_id: machine.machine_id,
    machine_number: machine.machine_number,
    machine_name: machine.machine_name,
    machine_type: machine.machine_type,
    location: machine.location,
    status: machine.status,
    maintenance_date: machine.maintenance_date,
    next_maintenance_date: machine.next_maintenance_date,
    created_at: machine.created_at,
    updated_at: machine.updated_at
  }));
};

// 取得工單詳細資料
export const getWorkOrderDetail = (workOrderId) => {
  const workOrder = mockWorksOrders.find(order => order.id === parseInt(workOrderId));
  if (!workOrder) return null;

  const orderItem = mockPurchaseOrderItems.find(item => 
    item.purchase_order_id === workOrder.purchase_order_id && 
    item.produce_code === workOrder.produce_code
  );
  const purchaseOrder = mockPurchaseOrders.find(order => 
    order.document_number === workOrder.purchase_order_id
  );
  
  const processings = mockWorksOrdersProcessing.filter(proc => 
    proc.works_order_id === workOrder.id
  ).map(proc => {
    const machine = mockMachine.find(m => m.machine_id === proc.machine_id);
    const operator = mockEmployees.find(emp => emp.user_id === proc.operator_id);
    const scheduledOperator = mockEmployees.find(emp => emp.user_id === proc.scheduled_operator_id);
    
    return {
      ...proc,
      machine_name: machine?.machine_name || 'N/A',
      operator_name: operator?.user_name || null,
      scheduled_operator_name: scheduledOperator?.user_name || null
    };
  });

  return {
    // 基本資訊
    document_number: purchaseOrder?.document_number || 'N/A',
    customer_name: purchaseOrder?.customer_name || 'N/A',
    customer_number: purchaseOrder?.customer_number || 'N/A',
    customer_code: purchaseOrder?.customer_code || 'N/A',
    order_staff: purchaseOrder?.order_staff || 'N/A',
    order_notes: purchaseOrder?.notes || 'N/A',
    order_date: purchaseOrder?.order_date || null,
    delivery_date: orderItem?.delivery_date || null,
    
    // 產品資訊
    produce_code: orderItem?.produce_code || 'N/A',
    product_code: orderItem?.product_code || 'N/A',
    product_name: orderItem?.product_name || 'N/A',
    product_specification: orderItem?.product_specification || 'N/A',
    material1: orderItem?.material1 || 'N/A',
    material2: orderItem?.material2 || 'N/A',
    quantity: orderItem?.quantity || 0,
    
    // 工單資訊
    works_order_id: workOrder.id,
    batch_quantity: workOrder.batch_quantity,
    produced_quantity: workOrder.produced_quantity,
    status: workOrder.status,
    // cost: workOrder.cost, // 移除工單成本欄位
    remarks: workOrder.remarks,
    
    // 製程資訊
    processings: processings.sort((a, b) => a.process_sequence - b.process_sequence)
  };
};
