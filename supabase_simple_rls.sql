-- 簡化版 RLS 政策設定
-- 此版本允許匿名用戶插入和查看所有預約（適合公開預約系統）

-- 刪除所有現有政策
DROP POLICY IF EXISTS "anon_insert_booking" ON nico;
DROP POLICY IF EXISTS "anon_select_own_booking" ON nico;
DROP POLICY IF EXISTS "authenticated_select_all" ON nico;
DROP POLICY IF EXISTS "authenticated_update_booking" ON nico;
DROP POLICY IF EXISTS "authenticated_delete_booking" ON nico;
DROP POLICY IF EXISTS "允許匿名用戶插入預約" ON nico;
DROP POLICY IF EXISTS "允許認證用戶查看預約" ON nico;
DROP POLICY IF EXISTS "允許認證用戶更新預約" ON nico;
DROP POLICY IF EXISTS "允許認證用戶刪除預約" ON nico;

-- 啟用 RLS
ALTER TABLE nico ENABLE ROW LEVEL SECURITY;

-- 允許所有人（包括匿名用戶）插入預約
CREATE POLICY "enable_insert_for_all"
  ON nico
  FOR INSERT
  TO public
  WITH CHECK (true);

-- 允許所有人（包括匿名用戶）查看預約（可選，如果不需要公開查看可以刪除此政策）
CREATE POLICY "enable_select_for_all"
  ON nico
  FOR SELECT
  TO public
  USING (true);

-- 只允許認證用戶更新和刪除（管理員功能）
CREATE POLICY "enable_update_for_authenticated"
  ON nico
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "enable_delete_for_authenticated"
  ON nico
  FOR DELETE
  TO authenticated
  USING (true);
