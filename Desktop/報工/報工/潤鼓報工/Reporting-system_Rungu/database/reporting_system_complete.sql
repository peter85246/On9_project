-- ================================================================
-- 通產報工系統 - 完整資料庫建立腳本
-- 包含：建立所有資料表、索引、外鍵約束、插入測試資料
-- 建立日期：2025-08-22
-- ================================================================

-- 設定時區
SET timezone = 'Asia/Taipei';

-- ================================================================
-- 第一部分：建立所有資料表
-- ================================================================

-- 1. 員工資訊表
CREATE TABLE employees (
    user_id SERIAL PRIMARY KEY,
    is_deleted SMALLINT NOT NULL DEFAULT 0,
    user_name VARCHAR(50) NOT NULL,
    account VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(64) NOT NULL,
    permission SMALLINT NOT NULL,
    department VARCHAR(50),
    email VARCHAR(100) UNIQUE,
    creation_time TIMESTAMP NOT NULL DEFAULT NOW(),
    update_time TIMESTAMP,
    last_login_time TIMESTAMP
);

-- 建立員工表索引
CREATE INDEX idx_employees_account ON employees(account);
CREATE INDEX idx_employees_is_deleted ON employees(is_deleted);

-- 2. 訂單主表
CREATE TABLE purchase_orders (
    document_number VARCHAR(50) PRIMARY KEY,
    order_date DATE NOT NULL,
    order_staff VARCHAR(10) NOT NULL,
    customer_number VARCHAR(50) NOT NULL,
    customer_code VARCHAR(50),
    customer_name VARCHAR(255),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 建立訂單主表索引
CREATE INDEX idx_purchase_orders_order_date ON purchase_orders(order_date);
CREATE INDEX idx_purchase_orders_customer ON purchase_orders(customer_name);

-- 3. 產品主檔
CREATE TABLE products (
    product_code TEXT PRIMARY KEY,
    product_name TEXT NOT NULL,
    spec_description TEXT,
    quantity INT DEFAULT 0,
    standard_cost NUMERIC(12,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);

-- 建立產品主檔索引
CREATE INDEX idx_products_name ON products(product_name);

-- 4. 訂單明細表
CREATE TABLE purchase_order_items (
    purchase_order_id VARCHAR(50) NOT NULL,
    produce_code TEXT NOT NULL,
    product_code TEXT NOT NULL,
    product_name TEXT NOT NULL,
    product_specification TEXT NOT NULL,
    material1 TEXT NOT NULL,
    material2 TEXT NOT NULL,
    quantity INT NOT NULL,
    delivery_date DATE,
    drawings VARCHAR(100),
    pending_quantity INT NOT NULL DEFAULT 0,
    start_time TIMESTAMP,
    end_time TIMESTAMP,
    status VARCHAR(50) NOT NULL DEFAULT '待生產',
    produced_quantity INT NOT NULL DEFAULT 0,
    PRIMARY KEY (purchase_order_id, product_code),
    FOREIGN KEY (purchase_order_id) REFERENCES purchase_orders(document_number) ON DELETE CASCADE,
    FOREIGN KEY (product_code) REFERENCES products(product_code) ON DELETE CASCADE
);

-- 建立訂單明細表索引
CREATE INDEX idx_purchase_order_items_status ON purchase_order_items(status);
CREATE INDEX idx_purchase_order_items_delivery ON purchase_order_items(delivery_date);

-- 5. 製程明細表
CREATE TABLE product_process_templates (
    id SERIAL PRIMARY KEY,
    product_number TEXT NOT NULL,
    produce_code TEXT NOT NULL,
    product_name TEXT NOT NULL,
    process_name VARCHAR(50),
    process_sequence INT NOT NULL,
    station_type VARCHAR(10) NOT NULL,
    station_number VARCHAR(10) NOT NULL,
    station_name VARCHAR(50) NOT NULL,
    work_name VARCHAR(50) NOT NULL,
    estimated_minutes INT,
    scheduled_operator_id INT,
    cost INT NOT NULL DEFAULT 0,
    UNIQUE(product_name, process_sequence),
    FOREIGN KEY (scheduled_operator_id) REFERENCES employees(user_id)
);

-- 建立製程明細表索引
CREATE INDEX idx_process_templates_product ON product_process_templates(product_name);
CREATE INDEX idx_process_templates_sequence ON product_process_templates(process_sequence);

-- 6. 機台表
CREATE TABLE machine (
    machine_id SERIAL PRIMARY KEY,
    machine_number VARCHAR(50) UNIQUE NOT NULL,
    machine_name VARCHAR(50) NOT NULL,
    machine_type VARCHAR(50),
    location VARCHAR(100),
    status VARCHAR(20) DEFAULT '正常',
    maintenance_date DATE,
    next_maintenance_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 建立機台表索引
CREATE INDEX idx_machine_number ON machine(machine_number);
CREATE INDEX idx_machine_status ON machine(status);

-- 7. 工單主表
CREATE TABLE works_orders (
    id SERIAL PRIMARY KEY,
    purchase_order_id VARCHAR(50) NOT NULL,
    produce_code TEXT NOT NULL,
    batch_quantity INT NOT NULL,
    start_time TIMESTAMP,
    end_time TIMESTAMP,
    status VARCHAR(50) NOT NULL DEFAULT '待生產',
    cost INT NOT NULL DEFAULT 0,
    produced_quantity INT NOT NULL DEFAULT 0,
    remarks TEXT,
    template_id INT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (template_id) REFERENCES product_process_templates(id),
    FOREIGN KEY (purchase_order_id) REFERENCES purchase_orders(document_number) ON DELETE CASCADE
);

-- 建立工單主表索引
CREATE INDEX idx_works_orders_status ON works_orders(status);
CREATE INDEX idx_works_orders_purchase_order ON works_orders(purchase_order_id);

-- 8. 工單明細表
CREATE TABLE works_orders_processing (
    id SERIAL PRIMARY KEY,
    process_sequence INT NOT NULL,
    works_order_id INT NOT NULL,
    machine_id INT,
    station_number VARCHAR(10) NOT NULL,
    station_name VARCHAR(50) NOT NULL,
    start_time TIMESTAMP,
    end_time TIMESTAMP,
    status VARCHAR(50) NOT NULL DEFAULT '待生產',
    produced_quantity INT NOT NULL DEFAULT 0,
    operator_id INT,
    actual_hours INT,
    notes TEXT,
    task_description TEXT,
    drawings TEXT,
    inspection_tool TEXT,
    estimated_start_at TIMESTAMP,
    estimated_finish_at TIMESTAMP,
    scheduled_operator_id INT,
    est_hours INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (works_order_id) REFERENCES works_orders(id) ON DELETE CASCADE,
    FOREIGN KEY (machine_id) REFERENCES machine(machine_id),
    FOREIGN KEY (operator_id) REFERENCES employees(user_id),
    FOREIGN KEY (scheduled_operator_id) REFERENCES employees(user_id)
);

-- 建立工單明細表索引
CREATE INDEX idx_works_processing_order ON works_orders_processing(works_order_id);
CREATE INDEX idx_works_processing_status ON works_orders_processing(status);
CREATE INDEX idx_works_processing_operator ON works_orders_processing(operator_id);

-- 9. 報工紀錄表
CREATE TABLE works_reporting_tracks (
    id SERIAL PRIMARY KEY,
    works_order_processing_id INT NOT NULL,
    works_order_id INT NOT NULL,
    operator_id INT NOT NULL,
    action_type VARCHAR(20) NOT NULL,
    action_time TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    remarks TEXT,
    FOREIGN KEY (works_order_processing_id) REFERENCES works_orders_processing(id) ON DELETE CASCADE,
    FOREIGN KEY (works_order_id) REFERENCES works_orders(id) ON DELETE CASCADE,
    FOREIGN KEY (operator_id) REFERENCES employees(user_id)
);

-- 建立報工紀錄表索引
CREATE INDEX idx_reporting_tracks_processing ON works_reporting_tracks(works_order_processing_id);
CREATE INDEX idx_reporting_tracks_action_type ON works_reporting_tracks(action_type);
CREATE INDEX idx_reporting_tracks_time ON works_reporting_tracks(action_time);

-- ================================================================
-- 第二部分：插入測試資料
-- ================================================================

-- 插入員工資料 (基於您的 xlsx 資料)
INSERT INTO employees (account, user_name, permission, password, is_deleted, creation_time) VALUES
('admin', 'Manager', 0, 'c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=', 0, '2025-08-07 02:15:56.137'),
('199101', '劉義春', 0, 'c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=', 0, '2025-08-07 02:15:56.137'),
('200401', '羅佧', 0, 'c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=', 0, '2025-08-07 02:15:56.137'),
('200901', '余佳臻', 0, 'c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=', 0, '2025-08-07 02:15:56.137'),
('201001', '洪立祥', 0, 'c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=', 0, '2025-08-07 02:15:56.137'),
('201101', '鍾政興', 0, 'c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=', 0, '2025-08-07 02:15:56.137'),
('201401', '余祥賓', 0, 'c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=', 0, '2025-08-07 02:15:56.137'),
('201403', '許准瑋', 0, 'c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=', 0, '2025-08-07 02:15:56.137'),
('201501', '許惟然', 0, 'c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=', 0, '2025-08-07 02:15:56.137'),
('201701', '余祥瑋', 0, 'c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=', 0, '2025-08-07 02:15:56.137'),
('201704', '戴雯婷', 0, 'c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=', 0, '2025-08-07 02:15:56.137'),
('202002', '林怡婷', 0, 'c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=', 0, '2025-08-07 02:15:56.137'),
('202101', '王氏菊', 0, 'c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=', 0, '2025-08-07 02:15:56.137'),
('202102', '林淑玲', 0, 'c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=', 0, '2025-08-07 02:15:56.137'),
('202105', '阮世顯', 0, 'c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=', 0, '2025-08-07 02:15:56.137'),
('202201', '黃治惟', 0, 'c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=', 0, '2025-08-07 02:15:56.137'),
('202202', '王泓鈞', 0, 'c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=', 0, '2025-08-07 02:15:56.137'),
('202305', '張維真', 0, 'c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=', 0, '2025-08-07 02:15:56.137'),
('202501', '楊軒禎', 0, 'c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=', 0, '2025-08-07 02:15:56.137'),
('202503', '劉季純', 0, 'c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=', 0, '2025-08-07 02:15:56.137'),
('202504', '康佳豪', 0, 'c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=', 0, '2025-08-07 02:15:56.137'),
('202505', '林家禾', 0, 'c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=', 0, '2025-08-07 02:15:56.137'),
('202506', '謝介雄', 0, 'c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=', 0, '2025-08-07 02:15:56.137');

-- 插入產品主檔測試資料
INSERT INTO products (product_code, product_name, spec_description, standard_cost) VALUES
('PACB5AQA7A-6.0-Q60.0-PA', '鐵氟龍D6管式內模(60度)', '鐵氟龍D6管式內模(60度)', 150.00),
('D20-34-OUTER', 'D20外模(34度)', 'D20外模(34度)', 220.00),
('PCC02NCZAH7B-45.0-41.1', '蝸峰腳料頭-尖頭(D45x41.1L)', '蝸峰腳料頭-尖頭(D45x41.1L)', 180.00);

-- 插入客戶訂單測試資料
INSERT INTO purchase_orders (document_number, order_date, order_staff, customer_number, customer_code, customer_name, notes) VALUES
('202507300001', '2025-07-30', '鍾政興', 'CUST001', 'MZ001', '明源', '急件處理'),
('202507300002', '2025-07-30', '劉義春', 'CUST002', 'JJ001', '加三', '標準製程'),
('202507300003', '2025-07-30', '余佳臻', 'CUST002', 'JJ001', '加三', '標準製程'),
('202507300004', '2025-07-30', '洪立祥', 'CUST002', 'JJ001', '加三', '標準製程'),
('202507300005', '2025-07-30', '鍾政興', 'CUST002', 'JJ001', '加三', '標準製程');

-- 插入訂單明細測試資料
INSERT INTO purchase_order_items (purchase_order_id, produce_code, product_code, product_name, product_specification, material1, material2, quantity, delivery_date, status) VALUES
('202507300001', 'A3581', 'PCC02NCZAH7B-45.0-41.1', '蝸峰腳料頭-尖頭(D45x41.1L)', '蝸峰腳料頭-尖頭(D45x41.1L)', 'SUS420', '拋光', 1, '2025-08-08', '進行中'),
('202507300002', '36227', 'D20-34-OUTER', 'D20外模(34度)', 'D20外模(34度)', 'SUS304', '拋光', 10, '2025-08-28', '已完成'),
('202507300003', '36228', 'D20-34-OUTER', 'D20外模(34度)', 'D20外模(34度)', 'SUS304', '拋光', 10, '2025-08-28', '進行中'),
('202507300004', '36229', 'D20-34-OUTER', 'D20外模(34度)', 'D20外模(34度)', 'SUS304', '拋光', 10, '2025-08-28', '待生產'),
('202507300005', '36230', 'D20-34-OUTER', 'D20外模(34度)', 'D20外模(34度)', 'SUS304', '拋光', 10, '2025-08-28', '待生產');

-- 插入機台測試資料
INSERT INTO machine (machine_number, machine_name, machine_type, location, status) VALUES
('A01', '傳統車床低階加工', '車床', '工廠A區', '正常'),
('A02', '傳統車床-免對前斜專用機', '車床', '工廠A區', '正常'),
('A05', '傳統車床5度專用機', '車床', '工廠A區', '正常'),
('R01', '拋光機', '拋光', '工廠R區', '正常'),
('CNC01', 'CNC車床加工機', 'CNC', '工廠C區', '正常'),
('CNC02', 'CNC銑床加工機', 'CNC', '工廠C區', '維修中');

-- 插入製程範本測試資料
INSERT INTO product_process_templates (product_number, produce_code, product_name, process_name, process_sequence, station_type, station_number, station_name, work_name, estimated_minutes, scheduled_operator_id, cost) VALUES
('PCC02NCZAH7B-45.0-41.1', 'A3581', '蝸峰腳料頭-尖頭(D45x41.1L)', 'CNC車床加工', 10, '工作站', 'CNC01', 'CNC車床加工', '車外徑、鑽孔', 120, 2, 50),
('PCC02NCZAH7B-45.0-41.1', 'A3581', '蝸峰腳料頭-尖頭(D45x41.1L)', '拋光', 20, '工作站', 'R01', '拋光', '倒角、穿孔、拋光', 60, 3, 30);

-- 插入工單主表測試資料
INSERT INTO works_orders (purchase_order_id, produce_code, batch_quantity, status, cost, produced_quantity, template_id) VALUES
('202507300001', 'A3581', 1, '進行中', 80, 0, 1),
('202507300002', '36227', 10, '已完成', 500, 10, NULL),
('202507300003', '36228', 10, '進行中', 500, 0, NULL),
('202507300004', '36229', 10, '待生產', 500, 0, NULL),
('202507300005', '36230', 10, '待生產', 500, 0, NULL);

-- 插入工單製程測試資料
INSERT INTO works_orders_processing (process_sequence, works_order_id, machine_id, station_number, station_name, status, produced_quantity, operator_id, scheduled_operator_id, est_hours, task_description) VALUES
(10, 1, 5, 'CNC01', 'CNC車床加工', '進行中', 0, 2, 2, 2, '車外徑、鑽孔'),
(20, 1, 4, 'R01', '拋光', '待生產', 0, NULL, 3, 1, '倒角、穿孔、拋光'),
(10, 2, 5, 'CNC01', 'CNC車床加工', '已完成', 10, 2, 2, 20, '車外徑、鑽孔'),
(10, 3, 5, 'CNC01', 'CNC車床加工', '進行中', 0, 2, 2, 20, '車外徑、鑽孔');

-- 插入報工紀錄測試資料
INSERT INTO works_reporting_tracks (works_order_processing_id, works_order_id, operator_id, action_type, action_time, remarks) VALUES
(1, 1, 2, 'start', '2025-08-21 12:27:29', '開始CNC加工'),
(3, 2, 2, 'start', '2025-08-20 08:00:00', '開始CNC加工'),
(3, 2, 2, 'stop', '2025-08-20 16:00:00', '完成CNC加工'),
(4, 3, 2, 'start', '2025-08-21 12:27:34', '開始CNC加工');

-- ================================================================
-- 完成資料庫建立
-- ================================================================

-- 顯示建立完成訊息
SELECT 'Database tables created successfully!' as message;

-- 顯示資料表統計
SELECT 
    'employees' as table_name, 
    COUNT(*) as record_count 
FROM employees
UNION ALL
SELECT 
    'purchase_orders' as table_name, 
    COUNT(*) as record_count 
FROM purchase_orders
UNION ALL
SELECT 
    'products' as table_name, 
    COUNT(*) as record_count 
FROM products
UNION ALL
SELECT 
    'purchase_order_items' as table_name, 
    COUNT(*) as record_count 
FROM purchase_order_items
UNION ALL
SELECT 
    'machine' as table_name, 
    COUNT(*) as record_count 
FROM machine
UNION ALL
SELECT 
    'works_orders' as table_name, 
    COUNT(*) as record_count 
FROM works_orders
UNION ALL
SELECT 
    'works_orders_processing' as table_name, 
    COUNT(*) as record_count 
FROM works_orders_processing
UNION ALL
SELECT 
    'works_reporting_tracks' as table_name, 
    COUNT(*) as record_count 
FROM works_reporting_tracks
ORDER BY table_name;
