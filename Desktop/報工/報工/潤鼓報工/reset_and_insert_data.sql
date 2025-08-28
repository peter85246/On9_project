-- =====================================================
-- 🔁 完整初始化：結構重建 + 大量測試數據（PostgreSQL）
-- =====================================================
BEGIN;

-- ========================
-- 0) 先清掉舊表（有依序，也加 CASCADE 保險）
-- ========================
DROP TABLE IF EXISTS works_reporting_logs CASCADE;
DROP TABLE IF EXISTS works_orders_processing CASCADE;
DROP TABLE IF EXISTS works_orders CASCADE;
DROP TABLE IF EXISTS purchase_order_items CASCADE;
DROP TABLE IF EXISTS purchase_orders CASCADE;
DROP TABLE IF EXISTS product_process_templates CASCADE;
DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS machine CASCADE;
DROP TABLE IF EXISTS process_permissions CASCADE;
DROP TABLE IF EXISTS processes CASCADE;
DROP TABLE IF EXISTS employees CASCADE;
DROP TABLE IF EXISTS roles CASCADE;

-- =====================================================
-- 1) 權限表 (roles)
-- =====================================================
CREATE TABLE roles (
    role_id SMALLINT PRIMARY KEY,
    role_name VARCHAR(50) UNIQUE NOT NULL,
    description TEXT
);

-- =====================================================
-- 2) 員工資訊表 (employees)
-- =====================================================
CREATE TABLE employees (
    user_id SERIAL PRIMARY KEY,
    is_deleted SMALLINT DEFAULT 0,
    user_name VARCHAR(50) NOT NULL,
    account VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(64) NOT NULL,
    permission SMALLINT NOT NULL REFERENCES roles(role_id),
    department VARCHAR(50),
    email VARCHAR(100),
    creation_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    update_time TIMESTAMP,
    last_login_time TIMESTAMP
);

-- =====================================================
-- 3) 訂單主表 (purchase_orders)
-- =====================================================
CREATE TABLE purchase_orders (
    document_number VARCHAR(50) PRIMARY KEY,
    order_date DATE NOT NULL,
    customer_number VARCHAR(50) NOT NULL,
    customer_code VARCHAR(50),
    customer_name VARCHAR(100),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX idx_order_date_index ON purchase_orders(order_date);

-- =====================================================
-- 4) 訂單明細表 (purchase_order_items)
-- =====================================================
CREATE TABLE purchase_order_items (
    purchase_order_id VARCHAR(50) NOT NULL,
    product_code TEXT NOT NULL,
    product_name TEXT NOT NULL,
    quantity INT NOT NULL,
    drawings VARCHAR(100),
    unit VARCHAR(50) NOT NULL,
    delivery_date DATE,
    pending_quantity INT DEFAULT 0,
    start_time TIMESTAMP,
    end_time TIMESTAMP,
    status VARCHAR(50) DEFAULT '待生產' NOT NULL CHECK (status IN ('待生產', '停單中', '進行中', '已完成')),
    produced_quantity INT DEFAULT 0 NOT NULL,
    CONSTRAINT pk_purchase_order PRIMARY KEY (purchase_order_id, product_code),
    CONSTRAINT fk_purchase_order FOREIGN KEY (purchase_order_id)
        REFERENCES purchase_orders(document_number) ON DELETE CASCADE
);
CREATE INDEX idx_purchase_order_id_status_idx ON purchase_order_items(purchase_order_id, status);

-- =====================================================
-- 5) 製程表 (processes)
-- =====================================================
CREATE TABLE processes (
    process_id SERIAL PRIMARY KEY,
    process_name VARCHAR(50) UNIQUE NOT NULL,
    process_description TEXT,
    creation_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    update_time TIMESTAMP
);

-- =====================================================
-- 6) 製程角色權限對照表 (process_permissions)
-- =====================================================
CREATE TABLE process_permissions (
    process_id INT NOT NULL,
    role_id SMALLINT NOT NULL,
    PRIMARY KEY (process_id, role_id),
    FOREIGN KEY (process_id) REFERENCES processes(process_id) ON DELETE CASCADE,
    FOREIGN KEY (role_id) REFERENCES roles(role_id) ON DELETE CASCADE
);

-- =====================================================
-- 7) 機台表 (machine)
-- =====================================================
CREATE TABLE machine (
    machine_id SERIAL PRIMARY KEY,
    machine_number VARCHAR(50) UNIQUE NOT NULL,
    machine_name VARCHAR(50),
    machine_ip VARCHAR(20),
    machine_type VARCHAR(50),
    location VARCHAR(100),
    status VARCHAR(20),
    quantity INT default 0,
    maintenance_date DATE,
    next_maintenance_date DATE,
    creation_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    update_time TIMESTAMP
);
ALTER TABLE machine ADD CONSTRAINT unique_machine_number UNIQUE(machine_number);

-- =====================================================
-- 8) 工單主表 (works_orders)
-- =====================================================
CREATE TABLE works_orders (
    id SERIAL PRIMARY KEY,
    purchase_order_id VARCHAR(50) NOT NULL,
    product_code TEXT NOT NULL,
    batch_quantity INT NOT NULL,
    start_time TIMESTAMP,
    end_time TIMESTAMP,
    status VARCHAR(50) DEFAULT '待生產' NOT NULL CHECK (status IN ('待生產', '進行中', '已完成')),
    produced_quantity INT DEFAULT 0 NOT NULL,
    remarks TEXT,
    FOREIGN KEY (purchase_order_id, product_code)
        REFERENCES purchase_order_items(purchase_order_id, product_code)
);
CREATE INDEX idx_purchase_order_item_idx ON works_orders(purchase_order_id, product_code);

-- =====================================================
-- 9) 工單處理表 (works_orders_processing)
-- =====================================================
CREATE TABLE works_orders_processing (
    id SERIAL PRIMARY KEY,
    works_order_id INT NOT NULL,
    process_id INT NOT NULL,
    machine_id INT,
    start_time TIMESTAMP,
    end_time TIMESTAMP,
    status VARCHAR(50) DEFAULT '待生產' NOT NULL CHECK (status IN ('待生產', '進行中', '已完成')),
    produced_quantity INT DEFAULT 0 NOT NULL,
    operator_id INT,
    estimated_hours INT,
    actual_hour INT,
    FOREIGN KEY (works_order_id) REFERENCES works_orders(id) ON DELETE CASCADE,
    FOREIGN KEY (process_id) REFERENCES processes(process_id),
    FOREIGN KEY (machine_id) REFERENCES machine(machine_id),
    FOREIGN KEY (operator_id) REFERENCES employees(user_id)
);
CREATE INDEX idx_works_order_processing_idx ON works_orders_processing(works_order_id, process_id, machine_id);

-- =====================================================
-- 10) 工單處理報工表 (works_reporting_logs)
-- =====================================================
CREATE TABLE works_reporting_logs (
    id SERIAL PRIMARY KEY,
    works_order_id INT NOT NULL,
    processing_id INT NOT NULL,
    report_start_time TIMESTAMP,
    report_end_time TIMESTAMP NOT NULL,
    reported_quantity INT NOT NULL,
    remarks TEXT,
    FOREIGN KEY (processing_id) REFERENCES works_orders_processing(id) ON DELETE CASCADE,
    FOREIGN KEY (works_order_id) REFERENCES works_orders(id) ON DELETE CASCADE
);
CREATE INDEX idx_reporting_processing_id ON works_reporting_logs(processing_id);
CREATE INDEX idx_reporting_works_order_id ON works_reporting_logs(works_order_id);

-- =====================================================
-- 11) 產品主檔 (products)
-- =====================================================
CREATE TABLE products (
    product_code TEXT PRIMARY KEY,
    product_name TEXT NOT NULL,
    spec_description TEXT,
    quantity INT DEFAULT 0,
    standard_cost NUMERIC(12,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);

-- =====================================================
-- 12) 製程模板 (product_process_templates)
-- =====================================================
CREATE TABLE product_process_templates (
    id SERIAL PRIMARY KEY,
    product_code TEXT NOT NULL,
    process_id INT NOT NULL,
    estimated_minutes INT,
    drawings VARCHAR(100),
    FOREIGN KEY (product_code) REFERENCES products(product_code),
    FOREIGN KEY (process_id) REFERENCES processes(process_id)
);

-- =====================================================
-- A) 匯入基礎資料：角色、製程、權限、機台、管理者
-- =====================================================

-- 角色
INSERT INTO roles (role_id, role_name) VALUES
    (0, '管理者'),
    (1, '加工'),
    (2, '檢驗'),
    (3, '品保'),
    (4, '生管'),
    (5, '技師'),
    (6, '業助'),
    (7, '其它');

-- 機台（-1 未指定，之後會新增多台）
INSERT INTO machine (machine_id, machine_number , machine_name)
VALUES (-1, '未指定', '未指定');

-- 製程
INSERT INTO processes (process_name) VALUES
    ('購料'),
    ('上機'),
    ('手樣確認'),
    ('量產'),
    ('後處理'),
    ('二次加工'),
    ('表面處理'),
    ('委外處理'),
    ('品檢包裝'),
    ('檢驗'),
    ('入庫'),
    ('組立'),
    ('重工');

-- 權限：管理者/品保/生管/業助 全製程
INSERT INTO process_permissions (process_id, role_id) SELECT process_id, 0 FROM processes;
INSERT INTO process_permissions (process_id, role_id) SELECT process_id, 3 FROM processes;
INSERT INTO process_permissions (process_id, role_id) SELECT process_id, 4 FROM processes;
INSERT INTO process_permissions (process_id, role_id) SELECT process_id, 6 FROM processes;

-- 權限：技師 → 上機、手樣確認、量產
INSERT INTO process_permissions (process_id, role_id)
SELECT process_id, 5 FROM processes WHERE process_name IN ('上機', '手樣確認', '量產');

-- 權限：加工 → 後處理、二次加工、組立
INSERT INTO process_permissions (process_id, role_id)
SELECT process_id, 1 FROM processes WHERE process_name IN ('後處理', '二次加工', '組立');

-- 權限：檢驗 → 品檢包裝、檢驗、入庫
INSERT INTO process_permissions (process_id, role_id)
SELECT process_id, 2 FROM processes WHERE process_name IN ('品檢包裝', '檢驗', '入庫');

-- 管理者帳號
INSERT INTO employees (user_name, account, password, permission, update_time, last_login_time)
VALUES ('Manager','admin','c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=',0,CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);

-- 再新增幾位員工（對應不同權限，供測試）
INSERT INTO employees (user_name, account, password, permission, department, email, update_time, last_login_time) VALUES
('張技師', 'tech01', 'c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=', 5, '技術部', 'tech01@company.com', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('李加工', 'worker01', 'c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=', 1, '加工部', 'worker01@company.com', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('王檢驗', 'qc01', 'c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=', 2, '品管部', 'qc01@company.com', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('陳生管', 'pm01', 'c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=', 4, '生管部', 'pm01@company.com', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('林品保', 'qa01', 'c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=', 3, '品保部', 'qa01@company.com', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('黃業助', 'sales01', 'c1IsuADdFdjL2mANt1xtsW6j80+RskjeNtULJmts6Bw=', 6, '業務部', 'sales01@company.com', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- 更多機台（id 將會是 1..n，方便下面製程資料引用）
INSERT INTO machine (machine_number, machine_name, machine_type, location, status, quantity, maintenance_date, next_maintenance_date, creation_time, update_time) VALUES
('CNC001', '立式銑床A', 'CNC銑床', '加工區A', '運行中', 1, '2025-01-01', '2025-04-01', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('CNC002', '車床B', 'CNC車床', '加工區A', '運行中', 1, '2025-01-15', '2025-04-15', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('CNC003', '加工中心C', 'CNC加工中心', '加工區B', '運行中', 1, '2025-01-10', '2025-04-10', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('M001', '手動銑床', '傳統銑床', '加工區C', '待機', 1, '2024-12-01', '2025-03-01', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('L001', '車床D', 'CNC車床', '加工區B', '運行中', 1, '2025-01-20', '2025-04-20', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('G001', '磨床A', '精密磨床', '精加工區', '運行中', 1, '2025-01-05', '2025-04-05', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('D001', '鑽床B', '立式鑽床', '加工區C', '待機', 1, '2024-12-15', '2025-03-15', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- =====================================================
-- B) 測試數據：產品 & 製程模板
-- =====================================================
INSERT INTO products (product_code, product_name, spec_description, quantity, standard_cost) VALUES
('P001', '蝸殻調料頭', 'CNC精密加工零件，材質：鋁合金', 100, 150.00),
('P002', '軸承座', '高精度軸承座，材質：不鏽鋼', 50, 280.00),
('P003', '連接器外殼', '電子連接器外殼，材質：塑膠', 200, 45.00),
('P004', '齒輪組', '精密齒輪組，材質：合金鋼', 30, 520.00),
('P005', '散熱片', '鋁製散熱片，陽極處理', 150, 85.00);

INSERT INTO product_process_templates (product_code, process_id, estimated_minutes, drawings) VALUES
-- P001
('P001', (SELECT process_id FROM processes WHERE process_name='上機'),   120, 'DWG-P001-001.pdf'),
('P001', (SELECT process_id FROM processes WHERE process_name='量產'),   180, 'DWG-P001-002.pdf'),
('P001', (SELECT process_id FROM processes WHERE process_name='後處理'),  60, 'DWG-P001-003.pdf'),
('P001', (SELECT process_id FROM processes WHERE process_name='檢驗'),    30, 'DWG-P001-004.pdf'),
('P001', (SELECT process_id FROM processes WHERE process_name='入庫'),    15, 'DWG-P001-005.pdf'),
-- P002
('P002', (SELECT process_id FROM processes WHERE process_name='上機'),    90, 'DWG-P002-001.pdf'),
('P002', (SELECT process_id FROM processes WHERE process_name='量產'),   240, 'DWG-P002-002.pdf'),
('P002', (SELECT process_id FROM processes WHERE process_name='表面處理'),120,'DWG-P002-003.pdf'),
('P002', (SELECT process_id FROM processes WHERE process_name='檢驗'),    45, 'DWG-P002-004.pdf'),
('P002', (SELECT process_id FROM processes WHERE process_name='入庫'),    20, 'DWG-P002-005.pdf'),
-- P003
('P003', (SELECT process_id FROM processes WHERE process_name='上機'),    60, 'DWG-P003-001.pdf'),
('P003', (SELECT process_id FROM processes WHERE process_name='量產'),    90, 'DWG-P003-002.pdf'),
('P003', (SELECT process_id FROM processes WHERE process_name='品檢包裝'),30,'DWG-P003-003.pdf'),
('P003', (SELECT process_id FROM processes WHERE process_name='入庫'),    10, 'DWG-P003-004.pdf'),
-- P004
('P004', (SELECT process_id FROM processes WHERE process_name='上機'),   150, 'DWG-P004-001.pdf'),
('P004', (SELECT process_id FROM processes WHERE process_name='量產'),   300, 'DWG-P004-002.pdf'),
('P004', (SELECT process_id FROM processes WHERE process_name='二次加工'),180,'DWG-P004-003.pdf'),
('P004', (SELECT process_id FROM processes WHERE process_name='表面處理'),120,'DWG-P004-004.pdf'),
('P004', (SELECT process_id FROM processes WHERE process_name='檢驗'),    60, 'DWG-P004-005.pdf'),
('P004', (SELECT process_id FROM processes WHERE process_name='入庫'),    30, 'DWG-P004-006.pdf'),
-- P005
('P005', (SELECT process_id FROM processes WHERE process_name='上機'),    90, 'DWG-P005-001.pdf'),
('P005', (SELECT process_id FROM processes WHERE process_name='量產'),   120, 'DWG-P005-002.pdf'),
('P005', (SELECT process_id FROM processes WHERE process_name='表面處理'), 90,'DWG-P005-003.pdf'),
('P005', (SELECT process_id FROM processes WHERE process_name='檢驗'),    30, 'DWG-P005-004.pdf'),
('P005', (SELECT process_id FROM processes WHERE process_name='入庫'),    15, 'DWG-P005-005.pdf');

-- =====================================================
-- C) 測試數據：訂單主檔 & 明細
-- =====================================================
INSERT INTO purchase_orders (document_number, order_date, customer_number, customer_code, customer_name, notes, created_at, updated_at) VALUES
('CNC001', '2025-01-15', 'C001', 'TC227', '通產科技股份有限公司', '急單，請優先處理', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('CNC002', '2025-01-18', 'C002', 'ABC123', '精密工業有限公司',       '標準交期', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('CNC003', '2025-01-20', 'C003', 'XYZ789', '電子科技股份有限公司',   '品質要求高', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('PO202501004', '2025-01-22', 'C001', 'TC227', '通產科技股份有限公司', '重複訂單', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('PO202501005', '2025-01-25', 'C004', 'DEF456', '機械製造有限公司',   '新客戶訂單', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('PO202501006', '2025-01-28', 'C005', 'GHI789', '自動化設備有限公司', '長期合作客戶', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('PO202501007', '2025-01-30', 'C002', 'ABC123', '精密工業有限公司',   '追加訂單', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

INSERT INTO purchase_order_items (purchase_order_id, product_code, product_name, quantity, drawings, unit, delivery_date, pending_quantity, start_time, end_time, status, produced_quantity) VALUES
-- CNC001
('CNC001', 'P001', '蝸殻調料頭', 10, 'DWG-P001.pdf', 'PCS', '2025-02-15', 5, '2025-01-16 08:00:00', NULL, '進行中', 5),
('CNC001', 'P002', '軸承座',      5, 'DWG-P002.pdf', 'PCS', '2025-02-15', 5, NULL, NULL, '待生產', 0),
-- CNC002
('CNC002', 'P003', '連接器外殼', 50, 'DWG-P003.pdf', 'PCS', '2025-02-20', 0, '2025-01-19 09:00:00', '2025-01-28 17:00:00', '已完成', 50),
('CNC002', 'P004', '齒輪組',      8, 'DWG-P004.pdf', 'PCS', '2025-02-25', 8, NULL, NULL, '待生產', 0),
-- CNC003
('CNC003', 'P001', '蝸殻調料頭', 15, 'DWG-P001.pdf', 'PCS', '2025-02-28',10, '2025-01-21 08:30:00', NULL, '進行中', 5),
('CNC003', 'P005', '散熱片',     20, 'DWG-P005.pdf', 'PCS', '2025-02-28',20, NULL, NULL, '待生產', 0),
-- PO202501004
('PO202501004', 'P002', '軸承座',      12, 'DWG-P002.pdf','PCS','2025-03-05',12, NULL, NULL, '待生產', 0),
('PO202501004', 'P003', '連接器外殼',  25, 'DWG-P003.pdf','PCS','2025-03-05',25, NULL, NULL, '待生產', 0),
-- PO202501005
('PO202501005', 'P003', '連接器外殼',  30, 'DWG-P003.pdf','PCS','2025-03-10',15, '2025-01-26 10:00:00', NULL, '進行中', 15),
('PO202501005', 'P004', '齒輪組',      12, 'DWG-P004.pdf','PCS','2025-03-10',12, NULL, NULL, '待生產', 0),
-- PO202501006
('PO202501006', 'P001', '蝸殻調料頭',  20, 'DWG-P001.pdf','PCS','2025-03-15',20, NULL, NULL, '待生產', 0),
('PO202501006', 'P005', '散熱片',      35, 'DWG-P005.pdf','PCS','2025-03-15',35, NULL, NULL, '待生產', 0),
-- PO202501007
('PO202501007', 'P002', '軸承座',       8, 'DWG-P002.pdf','PCS','2025-03-20', 8, NULL, NULL, '待生產', 0),
('PO202501007', 'P004', '齒輪組',       6, 'DWG-P004.pdf','PCS','2025-03-20', 6, NULL, NULL, '待生產', 0);

-- =====================================================
-- D) 測試數據：工單 / 工單處理 / 報工
-- 注意：works_orders 自增 id 預期為 1..N，下面的處理/報工以此對應
-- =====================================================
INSERT INTO works_orders (purchase_order_id, product_code, batch_quantity, start_time, end_time, status, produced_quantity, remarks) VALUES
-- CNC001 對應工單
('CNC001', 'P001', 10, '2025-01-16 08:00:00', NULL, '進行中', 5, '第一批生產'),
('CNC001', 'P002',  5, NULL, NULL, '待生產', 0, '等待排程'),
-- CNC002
('CNC002', 'P003', 50, '2025-01-19 09:00:00', '2025-01-28 17:00:00', '已完成', 50, '已完成交貨'),
('CNC002', 'P004',  8, NULL, NULL, '待生產', 0, '等待原料'),
-- CNC003
('CNC003', 'P001', 15, '2025-01-21 08:30:00', NULL, '進行中', 5, '進行中'),
('CNC003', 'P005', 20, NULL, NULL, '待生產', 0, '等待排程'),
-- PO202501004
('PO202501004', 'P002', 12, NULL, NULL, '待生產', 0, '新工單'),
('PO202501004', 'P003', 25, NULL, NULL, '待生產', 0, '新工單'),
-- PO202501005
('PO202501005', 'P003', 30, '2025-01-26 10:00:00', NULL, '進行中', 15, '進行中'),
('PO202501005', 'P004', 12, NULL, NULL, '待生產', 0, '等待排程'),
-- PO202501006
('PO202501006', 'P001', 20, NULL, NULL, '待生產', 0, '新工單'),
('PO202501006', 'P005', 35, NULL, NULL, '待生產', 0, '新工單'),
-- PO202501007
('PO202501007', 'P002',  8, NULL, NULL, '待生產', 0, '新工單'),
('PO202501007', 'P004',  6, NULL, NULL, '待生產', 0, '新工單');

-- 依據上面自增的 id：1..14
-- 這裡用已知的機台 id：
--   -1: 未指定； 1:CNC001, 2:CNC002, 3:CNC003, 4:M001, 5:L001, 6:G001, 7:D001
-- 操作者：
--   1: admin, 2: 張技師, 3: 李加工, 4: 王檢驗, 5: 陳生管, 6: 林品保, 7: 黃業助

INSERT INTO works_orders_processing
(works_order_id, process_id, machine_id, start_time, end_time, status, produced_quantity, operator_id, estimated_hours, actual_hour) VALUES
-- 工單1 (CNC001-P001 蝸殻調料頭)
(1, (SELECT process_id FROM processes WHERE process_name='上機'), 1, '2025-01-16 08:00:00', '2025-01-16 10:00:00', '已完成', 10, 2, 2, 2),
(1, (SELECT process_id FROM processes WHERE process_name='量產'), 1, '2025-01-16 10:30:00', '2025-01-17 14:30:00', '已完成', 10, 3, 3, 4),
(1, (SELECT process_id FROM processes WHERE process_name='後處理'), 2, '2025-01-17 15:00:00', '2025-01-17 16:00:00', '已完成', 5, 3, 1, 1),
(1, (SELECT process_id FROM processes WHERE process_name='檢驗'), -1, '2025-01-17 16:30:00', NULL, '進行中', 0, 4, 1, 0),
(1, (SELECT process_id FROM processes WHERE process_name='入庫'), -1, NULL, NULL, '待生產', 0, NULL, 1, 0),

-- 工單3 (CNC002-P003 連接器外殼) - 已完成
(3, (SELECT process_id FROM processes WHERE process_name='上機'), 2, '2025-01-19 09:00:00', '2025-01-19 10:00:00', '已完成', 50, 2, 1, 1),
(3, (SELECT process_id FROM processes WHERE process_name='量產'), 2, '2025-01-19 10:30:00', '2025-01-20 12:00:00', '已完成', 50, 3, 2, 2),
(3, (SELECT process_id FROM processes WHERE process_name='品檢包裝'), -1, '2025-01-20 14:00:00', '2025-01-20 14:30:00', '已完成', 50, 4, 1, 1),
(3, (SELECT process_id FROM processes WHERE process_name='入庫'), -1, '2025-01-20 15:00:00', '2025-01-20 15:15:00', '已完成', 50, 5, 1, 1),

-- 工單5 (CNC003-P001 蝸殻調料頭) - 進行中
(5, (SELECT process_id FROM processes WHERE process_name='上機'), 3, '2025-01-21 08:30:00', '2025-01-21 10:30:00', '已完成', 15, 2, 2, 2),
(5, (SELECT process_id FROM processes WHERE process_name='量產'), 3, '2025-01-21 11:00:00', NULL, '進行中', 5, 3, 3, 0),
(5, (SELECT process_id FROM processes WHERE process_name='後處理'), 2, NULL, NULL, '待生產', 0, NULL, 1, 0),
(5, (SELECT process_id FROM processes WHERE process_name='檢驗'), -1, NULL, NULL, '待生產', 0, NULL, 1, 0),
(5, (SELECT process_id FROM processes WHERE process_name='入庫'), -1, NULL, NULL, '待生產', 0, NULL, 1, 0),

-- 工單9 (PO202501005-P003 連接器外殼) - 進行中
(9, (SELECT process_id FROM processes WHERE process_name='上機'), 2, '2025-01-26 10:00:00', '2025-01-26 11:00:00', '已完成', 30, 2, 1, 1),
(9, (SELECT process_id FROM processes WHERE process_name='量產'), 2, '2025-01-26 11:30:00', NULL, '進行中', 15, 3, 2, 0),
(9, (SELECT process_id FROM processes WHERE process_name='品檢包裝'), -1, NULL, NULL, '待生產', 0, NULL, 1, 0),
(9, (SELECT process_id FROM processes WHERE process_name='入庫'), -1, NULL, NULL, '待生產', 0, NULL, 1, 0);

-- 報工紀錄
INSERT INTO works_reporting_logs
(works_order_id, processing_id, report_start_time, report_end_time, reported_quantity, remarks)
VALUES
-- 工單1：對應上面 processing 自增 id，這裡直接以實際插入順序抓 id
-- 為避免硬編號，這裡用子查詢鎖定
-- 上機（工單1）
(1, (SELECT id FROM works_orders_processing WHERE works_order_id=1 AND (SELECT process_name FROM processes WHERE processes.process_id=works_orders_processing.process_id)='上機' LIMIT 1),
 '2025-01-16 08:00:00','2025-01-16 10:00:00',10,'上機完成'),
-- 量產（工單1）
(1, (SELECT id FROM works_orders_processing WHERE works_order_id=1 AND (SELECT process_name FROM processes WHERE processes.process_id=works_orders_processing.process_id)='量產' ORDER BY id LIMIT 1),
 '2025-01-16 10:30:00','2025-01-17 14:30:00',10,'量產完成'),
-- 後處理（工單1）
(1, (SELECT id FROM works_orders_processing WHERE works_order_id=1 AND (SELECT process_name FROM processes WHERE processes.process_id=works_orders_processing.process_id)='後處理' LIMIT 1),
 '2025-01-17 15:00:00','2025-01-17 16:00:00',5,'後處理完成'),

-- 工單3（已完成）
(3, (SELECT id FROM works_orders_processing WHERE works_order_id=3 AND (SELECT process_name FROM processes WHERE processes.process_id=works_orders_processing.process_id)='上機' LIMIT 1),
 '2025-01-19 09:00:00','2025-01-19 10:00:00',50,'上機完成'),
(3, (SELECT id FROM works_orders_processing WHERE works_order_id=3 AND (SELECT process_name FROM processes WHERE processes.process_id=works_orders_processing.process_id)='量產' LIMIT 1),
 '2025-01-19 10:30:00','2025-01-20 12:00:00',50,'量產完成'),
(3, (SELECT id FROM works_orders_processing WHERE works_order_id=3 AND (SELECT process_name FROM processes WHERE processes.process_id=works_orders_processing.process_id)='品檢包裝' LIMIT 1),
 '2025-01-20 14:00:00','2025-01-20 14:30:00',50,'品檢包裝完成'),
(3, (SELECT id FROM works_orders_processing WHERE works_order_id=3 AND (SELECT process_name FROM processes WHERE processes.process_id=works_orders_processing.process_id)='入庫' LIMIT 1),
 '2025-01-20 15:00:00','2025-01-20 15:15:00',50,'入庫完成'),

-- 工單5（進行中）
(5, (SELECT id FROM works_orders_processing WHERE works_order_id=5 AND (SELECT process_name FROM processes WHERE processes.process_id=works_orders_processing.process_id)='上機' LIMIT 1),
 '2025-01-21 08:30:00','2025-01-21 10:30:00',15,'上機完成'),
(5, (SELECT id FROM works_orders_processing WHERE works_order_id=5 AND (SELECT process_name FROM processes WHERE processes.process_id=works_orders_processing.process_id)='量產' LIMIT 1),
 '2025-01-21 11:00:00','2025-01-28 12:00:00',5,'量產進行中'),

-- 工單9（進行中）
(9, (SELECT id FROM works_orders_processing WHERE works_order_id=9 AND (SELECT process_name FROM processes WHERE processes.process_id=works_orders_processing.process_id)='上機' LIMIT 1),
 '2025-01-26 10:00:00','2025-01-26 11:00:00',30,'上機完成'),
(9, (SELECT id FROM works_orders_processing WHERE works_order_id=9 AND (SELECT process_name FROM processes WHERE processes.process_id=works_orders_processing.process_id)='量產' LIMIT 1),
 '2025-01-26 11:30:00','2025-01-28 12:00:00',15,'量產進行中');

COMMIT;

-- =====================================================
-- ✅ 驗證查詢（可選）
-- =====================================================
-- 各表筆數
SELECT 'roles' AS table_name, COUNT(*) FROM roles
UNION ALL SELECT 'employees', COUNT(*) FROM employees
UNION ALL SELECT 'processes', COUNT(*) FROM processes
UNION ALL SELECT 'process_permissions', COUNT(*) FROM process_permissions
UNION ALL SELECT 'machine', COUNT(*) FROM machine
UNION ALL SELECT 'products', COUNT(*) FROM products
UNION ALL SELECT 'product_process_templates', COUNT(*) FROM product_process_templates
UNION ALL SELECT 'purchase_orders', COUNT(*) FROM purchase_orders
UNION ALL SELECT 'purchase_order_items', COUNT(*) FROM purchase_order_items
UNION ALL SELECT 'works_orders', COUNT(*) FROM works_orders
UNION ALL SELECT 'works_orders_processing', COUNT(*) FROM works_orders_processing
UNION ALL SELECT 'works_reporting_logs', COUNT(*) FROM works_reporting_logs;

-- 你之前測試過的查詢樣板（可用 user_id=1 管理者）
-- Purchase_Orders_Overview
SELECT DISTINCT
  po.document_number, po.order_date, po.customer_number, po.customer_code,
  po.customer_name, po.notes,
  poi.product_code, poi.product_name, poi.quantity, poi.unit, poi.delivery_date,
  poi.pending_quantity, poi.start_time, poi.end_time, poi.status, poi.produced_quantity
FROM employees e
JOIN process_permissions pp ON e.permission = pp.role_id
JOIN product_process_templates ppt ON pp.process_id = ppt.process_id
JOIN purchase_order_items poi ON ppt.product_code = poi.product_code
JOIN purchase_orders po ON po.document_number = poi.purchase_order_id
WHERE e.user_id = 1
ORDER BY poi.delivery_date ASC, po.document_number, poi.product_code;

-- SearchWorksOrder
SELECT * FROM works_orders WHERE purchase_order_id = 'CNC001';

-- SearchWorksOrderProcessing（工單1）
SELECT wop.id, wop.works_order_id, wop.process_id, pr.process_name, wop.machine_id, m.machine_number,
       wop.operator_id, e.user_name AS operator_name, wop.start_time, wop.end_time, wop.status, wop.produced_quantity,
       w.purchase_order_id, w.product_code, poi.product_name, w.remarks,
       CASE WHEN pp.role_id IS NOT NULL THEN true ELSE false END AS is_visible
FROM works_orders_processing AS wop 
LEFT JOIN processes AS pr ON wop.process_id = pr.process_id
LEFT JOIN machine AS m ON wop.machine_id = m.machine_id
LEFT JOIN works_orders AS w ON wop.works_order_id = w.id
LEFT JOIN employees AS e ON wop.operator_id = e.user_id
LEFT JOIN purchase_order_items AS poi ON w.purchase_order_id = poi.purchase_order_id AND w.product_code = poi.product_code
LEFT JOIN employees AS cs ON cs.user_id = 1
LEFT JOIN process_permissions AS pp ON pp.process_id = wop.process_id AND pp.role_id = cs.permission
WHERE wop.works_order_id = 1
ORDER BY wop.process_id;

-- 機台/員工清單
SELECT * FROM machine ORDER BY machine_id;
SELECT user_id, user_name, account, permission, department, email FROM employees ORDER BY user_id;
