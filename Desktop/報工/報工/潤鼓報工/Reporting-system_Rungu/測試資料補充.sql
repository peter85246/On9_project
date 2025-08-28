-- ===============================================
-- 通產工單管理系統 - 測試資料補充腳本
-- 用途：修復前端顯示問題，補充缺失數據
-- ===============================================

-- ===========================================
-- 1. 更新 admin 員工基本資料
-- ===========================================
UPDATE employees 
SET 
    department = '管理部',
    email = LOWER(account) || '@tungsan.com.tw',
    last_login_time = CURRENT_TIMESTAMP,
    update_time = CURRENT_TIMESTAMP,
    is_deleted = 0
WHERE account = 'admin';

-- 更新其他員工資料
UPDATE employees 
SET 
    department = CASE 
        WHEN user_name LIKE '%工程師%' THEN '工程部'
        WHEN user_name LIKE '%技術%' THEN '技術部'  
        WHEN user_name LIKE '%品管%' THEN '品管部'
        WHEN user_name LIKE '%生產%' THEN '生產部'
        ELSE '製造部'
    END,
    email = LOWER(account) || '@tungsan.com.tw',
    last_login_time = CURRENT_TIMESTAMP - INTERVAL '1 day' * (RANDOM() * 30),
    update_time = CURRENT_TIMESTAMP,
    is_deleted = 0
WHERE account != 'admin' AND (department IS NULL OR department = '');

-- ===========================================
-- 2. 更新機台基本資料
-- ===========================================
UPDATE machine 
SET 
    created_at = CURRENT_TIMESTAMP - INTERVAL '1 year',
    updated_at = CURRENT_TIMESTAMP,
    machine_type = CASE 
        WHEN machine_name LIKE '%CNC%' THEN 'CNC加工機'
        WHEN machine_name LIKE '%車床%' THEN '車床設備'
        WHEN machine_name LIKE '%銑床%' THEN '銑床設備'
        WHEN machine_name LIKE '%磨床%' THEN '磨床設備'
        WHEN machine_name LIKE '%鑽床%' THEN '鑽床設備'
        ELSE '通用機台'
    END,
    location = CASE 
        WHEN id % 4 = 0 THEN 'A區生產線'
        WHEN id % 4 = 1 THEN 'B區生產線'
        WHEN id % 4 = 2 THEN 'C區生產線'
        ELSE 'D區生產線'
    END
WHERE machine_type IS NULL OR machine_type = '' OR location IS NULL OR location = '';

-- ===========================================
-- 3. 更新主工單資料
-- ===========================================
UPDATE purchase_orders 
SET 
    order_staff = '張經理',
    customer_number = 'CUST' || SUBSTRING(purchase_order_id, 5, 4),
    customer_code = 'C' || SUBSTRING(purchase_order_id, 7, 3),
    customer_name = CASE 
        WHEN purchase_order_id LIKE '%0001%' THEN '通產精密工業股份有限公司'
        WHEN purchase_order_id LIKE '%0002%' THEN '科技製造有限公司'
        WHEN purchase_order_id LIKE '%0003%' THEN '精密機械工業公司'
        ELSE '台灣製造企業有限公司'
    END,
    notes = '標準生產工單，請按圖面要求製作'
WHERE purchase_order_id IN ('202507300001', '202507300002', '202507300003', '202507300004');

-- ===========================================
-- 4. 更新工單項目資料
-- ===========================================
UPDATE purchase_order_items 
SET 
    material1 = CASE 
        WHEN produce_code LIKE 'A%' THEN 'SUS304不鏽鋼'
        WHEN produce_code LIKE 'B%' THEN 'AL6061鋁合金'
        WHEN produce_code LIKE 'C%' THEN 'S45C碳鋼'
        ELSE 'SUS316不鏽鋼'
    END,
    material2 = CASE 
        WHEN produce_code LIKE 'A%' THEN '表面拋光處理'
        WHEN produce_code LIKE 'B%' THEN '陽極處理'
        WHEN produce_code LIKE 'C%' THEN '熱處理'
        ELSE '電鍍處理'
    END,
    delivery_date = order_date + INTERVAL '30 days',
    drawings = produce_code || '_製程圖面.dwg',
    status = CASE 
        WHEN produce_code = 'A3581' THEN '已完成'
        WHEN produce_code IN ('36227', '36228', '36229') THEN '進行中'
        ELSE '待生產'
    END
WHERE produce_code IN ('A3581', '36227', '36228', '36229', '36230', '36231', '36232');

-- ===========================================
-- 5. 修復工單狀態一致性
-- ===========================================

-- 更新 works_orders 狀態以匹配 purchase_order_items
UPDATE works_orders 
SET status = poi.status
FROM purchase_order_items poi 
WHERE works_orders.produce_code = poi.produce_code;

-- ===========================================
-- 6. 更新製程工時和人員配置
-- ===========================================

-- 更新預估工時
UPDATE works_orders_processing 
SET 
    est_hours = CASE 
        WHEN station_number LIKE 'A%' THEN 4  -- 粗加工 4小時
        WHEN station_number LIKE 'B%' THEN 6  -- 精加工 6小時
        WHEN station_number LIKE 'C%' THEN 3  -- 表面處理 3小時
        WHEN station_number LIKE 'L%' THEN 1  -- 品檢 1小時
        ELSE 2  -- 其他工序 2小時
    END
WHERE est_hours = 0 OR est_hours IS NULL;

-- 更新實際工時（已完成的工序）
UPDATE works_orders_processing 
SET 
    actual_hours = CASE 
        WHEN status = '已完成' THEN 
            CASE 
                WHEN station_number LIKE 'A%' THEN est_hours + (RANDOM() * 2 - 1)  -- ±1小時變動
                WHEN station_number LIKE 'B%' THEN est_hours + (RANDOM() * 3 - 1.5)  -- ±1.5小時變動
                ELSE est_hours + (RANDOM() * 1 - 0.5)  -- ±0.5小時變動
            END
        WHEN status = '進行中' THEN est_hours * 0.6  -- 進行中約60%
        ELSE 0  -- 待生產
    END
WHERE actual_hours = 0 OR actual_hours IS NULL;

-- 分配操作人員
UPDATE works_orders_processing 
SET 
    operator_id = CASE (id % 5)
        WHEN 0 THEN 2  -- 劉義春
        WHEN 1 THEN 4  -- 余佳臻
        WHEN 2 THEN 5  -- 洪立祥
        WHEN 3 THEN 6  -- 黃志明
        ELSE 7  -- 林子涵
    END
WHERE operator_id IS NULL OR operator_id = 0;

-- 分配預定操作人員（與實際操作人員相同或不同）
UPDATE works_orders_processing 
SET 
    scheduled_operator_id = CASE 
        WHEN status = '已完成' THEN operator_id  -- 已完成：實際=預定
        WHEN status = '進行中' THEN operator_id  -- 進行中：實際=預定
        ELSE 
            CASE ((id + 1) % 5)
                WHEN 0 THEN 2
                WHEN 1 THEN 4
                WHEN 2 THEN 5
                WHEN 3 THEN 6
                ELSE 7
            END
    END
WHERE scheduled_operator_id IS NULL OR scheduled_operator_id = 0;

-- ===========================================
-- 7. 更新製程時間
-- ===========================================

-- 為已完成的製程設定時間
UPDATE works_orders_processing 
SET 
    start_time = CURRENT_TIMESTAMP - INTERVAL '5 days' + (RANDOM() * INTERVAL '3 days'),
    end_time = start_time + (actual_hours || ' hours')::INTERVAL,
    estimated_start_at = start_time - INTERVAL '1 hour',
    estimated_finish_at = estimated_start_at + (est_hours || ' hours')::INTERVAL
WHERE status = '已完成' AND (start_time IS NULL OR end_time IS NULL);

-- 為進行中的製程設定開始時間
UPDATE works_orders_processing 
SET 
    start_time = CURRENT_TIMESTAMP - (RANDOM() * INTERVAL '2 days'),
    estimated_start_at = start_time - INTERVAL '30 minutes',
    estimated_finish_at = estimated_start_at + (est_hours || ' hours')::INTERVAL
WHERE status = '進行中' AND start_time IS NULL;

-- 為待生產的製程設定預估時間
UPDATE works_orders_processing 
SET 
    estimated_start_at = CURRENT_TIMESTAMP + (RANDOM() * INTERVAL '7 days'),
    estimated_finish_at = estimated_start_at + (est_hours || ' hours')::INTERVAL
WHERE status = '待生產' AND estimated_start_at IS NULL;

-- ===========================================
-- 8. 補充子工單資料
-- ===========================================

-- 檢查並補充缺失的 works_orders 記錄
INSERT INTO works_orders (
    purchase_order_id, produce_code, batch_quantity, produced_quantity, 
    start_time, end_time, status, cost, remarks, template_id
)
SELECT DISTINCT 
    poi.purchase_order_id,
    poi.produce_code,
    poi.quantity,
    CASE 
        WHEN poi.status = '已完成' THEN poi.quantity
        WHEN poi.status = '進行中' THEN FLOOR(poi.quantity * 0.6)
        ELSE 0
    END,
    CASE 
        WHEN poi.status = '已完成' THEN CURRENT_TIMESTAMP - INTERVAL '5 days'
        WHEN poi.status = '進行中' THEN CURRENT_TIMESTAMP - INTERVAL '2 days'
        ELSE NULL
    END,
    CASE 
        WHEN poi.status = '已完成' THEN CURRENT_TIMESTAMP - INTERVAL '1 day'
        ELSE NULL
    END,
    poi.status,
    poi.quantity * 150,  -- 每件150元成本
    CASE 
        WHEN poi.status = '已完成' THEN '生產完成，品質良好'
        WHEN poi.status = '進行中' THEN '正在生產中'
        ELSE '等待生產排程'
    END,
    1
FROM purchase_order_items poi
WHERE poi.produce_code IN ('A3581', '36227', '36228', '36229', '36230', '36231', '36232')
  AND poi.produce_code NOT IN (SELECT DISTINCT produce_code FROM works_orders WHERE produce_code IS NOT NULL);

-- ===========================================
-- 9. 補充製程資料
-- ===========================================

-- 為新的子工單創建基本製程
INSERT INTO works_orders_processing (
    works_order_id, process_sequence, station_number, station_name, 
    status, produced_quantity, est_hours, task_description
)
SELECT DISTINCT 
    wo.id,
    130 + seq,  -- 製程順序
    CASE seq
        WHEN 1 THEN 'B01'
        WHEN 2 THEN 'C01' 
        WHEN 3 THEN 'L01'
        ELSE 'A01'
    END,
    CASE seq
        WHEN 1 THEN 'CNC車床加工'
        WHEN 2 THEN '表面處理'
        WHEN 3 THEN '品質檢驗'
        ELSE '準備作業'
    END,
    '待生產',
    0,
    CASE seq
        WHEN 1 THEN 6
        WHEN 2 THEN 3
        WHEN 3 THEN 1
        ELSE 2
    END,
    CASE seq
        WHEN 1 THEN '精密車床加工：按圖面要求進行精確加工'
        WHEN 2 THEN '表面處理：拋光、去毛刺、清潔'
        WHEN 3 THEN '品質檢驗：尺寸檢測、外觀檢查'
        ELSE '準備作業：材料準備、工具檢查'
    END
FROM works_orders wo
CROSS JOIN (SELECT 1 as seq UNION SELECT 2 UNION SELECT 3) sequences
WHERE wo.produce_code IN ('36227', '36228', '36229', '36230', '36231', '36232')
  AND wo.id NOT IN (SELECT DISTINCT works_order_id FROM works_orders_processing);

-- ===========================================
-- 10. 驗證修復結果
-- ===========================================

-- 檢查 admin 用戶狀態
SELECT '✅ Admin用戶檢查' as 檢查項目, user_name, account, is_deleted, department, email
FROM employees 
WHERE account = 'admin';

-- 檢查機台資料
SELECT '✅ 機台資料檢查' as 檢查項目, COUNT(*) as 機台數量, 
       COUNT(CASE WHEN machine_type IS NOT NULL AND machine_type != '' THEN 1 END) as 有類型機台,
       COUNT(CASE WHEN location IS NOT NULL AND location != '' THEN 1 END) as 有位置機台
FROM machine;

-- 檢查工單資料
SELECT '✅ 工單資料檢查' as 檢查項目, 
       COUNT(*) as 總工單數,
       COUNT(CASE WHEN status = '已完成' THEN 1 END) as 已完成,
       COUNT(CASE WHEN status = '進行中' THEN 1 END) as 進行中,
       COUNT(CASE WHEN status = '待生產' THEN 1 END) as 待生產
FROM purchase_order_items 
WHERE produce_code IN ('A3581', '36227', '36228', '36229', '36230', '36231', '36232');

-- 檢查製程資料
SELECT '✅ 製程資料檢查' as 檢查項目, wo.produce_code, COUNT(wop.id) as 製程數量
FROM works_orders wo
LEFT JOIN works_orders_processing wop ON wo.id = wop.works_order_id
WHERE wo.produce_code IN ('36227', '36228', '36229')
GROUP BY wo.produce_code;

SELECT '🎉 修復補充完成！請重新測試前端頁面。' as 執行結果;
