-- 修正更新預約的 RLS 權限問題
-- 允許匿名用戶也能更新和查詢預約（用於管理後台）

-- 刪除現有的更新政策
DROP POLICY IF EXISTS "enable_update_for_authenticated" ON nico;
DROP POLICY IF EXISTS "enable_update_for_all" ON nico;
DROP POLICY IF EXISTS "anon_update_booking" ON nico;

-- 允許所有人（包括匿名用戶）更新預約
CREATE POLICY "enable_update_for_all"
  ON nico
  FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);

-- 確保查詢政策允許所有人查看（如果還沒有）
DROP POLICY IF EXISTS "enable_select_for_all" ON nico;
CREATE POLICY "enable_select_for_all"
  ON nico
  FOR SELECT
  TO public
  USING (true);

-- 確保刪除政策允許所有人（如果需要）
DROP POLICY IF EXISTS "enable_delete_for_all" ON nico;
CREATE POLICY "enable_delete_for_all"
  ON nico
  FOR DELETE
  TO public
  USING (true);
