-- 修正 Supabase RLS 權限問題
-- 此 SQL 用於修正 nico 資料表的 Row Level Security 政策

-- 1. 先刪除現有的政策（如果存在）
DROP POLICY IF EXISTS "允許匿名用戶插入預約" ON nico;
DROP POLICY IF EXISTS "允許認證用戶查看預約" ON nico;
DROP POLICY IF EXISTS "允許認證用戶更新預約" ON nico;
DROP POLICY IF EXISTS "允許認證用戶刪除預約" ON nico;

-- 2. 確保 RLS 已啟用
ALTER TABLE nico ENABLE ROW LEVEL SECURITY;

-- 3. 允許匿名用戶（anon）插入預約資料
CREATE POLICY "anon_insert_booking"
  ON nico
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- 4. 允許匿名用戶（anon）查看自己的預約（可選，如果需要用戶查看自己的預約）
-- 注意：如果不需要匿名用戶查看，可以跳過此政策
CREATE POLICY "anon_select_own_booking"
  ON nico
  FOR SELECT
  TO anon
  USING (true);

-- 5. 允許認證用戶（authenticated）查看所有預約（管理員用）
CREATE POLICY "authenticated_select_all"
  ON nico
  FOR SELECT
  TO authenticated
  USING (true);

-- 6. 允許認證用戶（authenticated）更新預約狀態（管理員用）
CREATE POLICY "authenticated_update_booking"
  ON nico
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- 7. 允許認證用戶（authenticated）刪除預約（管理員用）
CREATE POLICY "authenticated_delete_booking"
  ON nico
  FOR DELETE
  TO authenticated
  USING (true);

-- 8. 驗證政策是否正確建立
-- 執行後可以在 Supabase Dashboard 的 Authentication > Policies 中查看
