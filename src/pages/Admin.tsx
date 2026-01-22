import { useState, useEffect } from 'react';
import { getAllBookings, updateBooking, deleteBooking } from '../services/supabase';
import type { Booking } from '../types/booking';

export default function Admin() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Booking>>({});

  // 載入所有預約
  const loadBookings = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getAllBookings();
      setBookings(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : '載入預約失敗');
      console.error('載入預約錯誤:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  // 更新預約狀態
  const handleUpdateStatus = async (id: string, status: 'yes' | 'no') => {
    try {
      console.log('開始更新狀態:', { id, status });
      const result = await updateBooking(id, { status });
      console.log('更新結果:', result);
      
      // 驗證更新是否成功
      if (result.status !== status) {
        console.warn('狀態未正確更新，重新載入資料...');
      }
      
      // 重新載入資料以確保顯示最新狀態
      await loadBookings();
      
      // 顯示成功訊息
      const statusText = status === 'yes' ? '已確認' : '未確認';
      console.log(`預約狀態已更新為: ${statusText}`);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '更新失敗';
      alert(`更新失敗: ${errorMessage}`);
      console.error('更新錯誤:', err);
      
      // 即使失敗也重新載入，以防部分更新成功
      try {
        await loadBookings();
      } catch (reloadError) {
        console.error('重新載入失敗:', reloadError);
      }
    }
  };

  // 開始編輯
  const handleStartEdit = (booking: Booking) => {
    setEditingId(booking.id || null);
    setEditForm({
      c_name: booking.c_name,
      phone: booking.phone,
      pet_type: booking.pet_type,
      pet_name: booking.pet_name,
      time: booking.time,
      status: booking.status,
      msg: booking.msg || '',
    });
  };

  // 取消編輯
  const handleCancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  // 儲存編輯
  const handleSaveEdit = async () => {
    if (!editingId) {
      console.error('沒有編輯 ID');
      return;
    }

    try {
      console.log('開始儲存編輯:', { editingId, editForm });
      
      // 準備更新資料
      const updateData: Partial<Booking> = {};
      
      // 處理每個欄位
      if (editForm.c_name !== undefined) updateData.c_name = editForm.c_name;
      if (editForm.phone !== undefined) updateData.phone = editForm.phone;
      if (editForm.pet_type !== undefined) updateData.pet_type = editForm.pet_type;
      if (editForm.pet_name !== undefined) updateData.pet_name = editForm.pet_name;
      if (editForm.status !== undefined) updateData.status = editForm.status;
      if (editForm.msg !== undefined) updateData.msg = editForm.msg;
      
      // 處理時間格式（確保是 ISO 格式）
      if (editForm.time) {
        try {
          const timeValue = editForm.time;
          if (typeof timeValue === 'string') {
            // 如果已經是 ISO 格式（包含 Z 或時區），直接使用
            if (timeValue.includes('Z') || timeValue.includes('+') || timeValue.includes('-', 10)) {
              // 驗證 ISO 格式是否有效
              const date = new Date(timeValue);
              if (!isNaN(date.getTime())) {
                updateData.time = date.toISOString();
                console.log('時間格式轉換:', { 原始: timeValue, 轉換後: date.toISOString() });
              } else {
                throw new Error('無效的 ISO 時間格式');
              }
            } else {
              // datetime-local 格式 (YYYY-MM-DDTHH:mm) 或類似格式
              // 需要明確處理為本地時間，然後轉換為 UTC
              const date = new Date(timeValue);
              if (!isNaN(date.getTime())) {
                // 確保轉換為 ISO 格式（UTC）
                updateData.time = date.toISOString();
                console.log('時間格式轉換:', { 原始: timeValue, 本地時間: date.toString(), UTC: date.toISOString() });
              } else {
                throw new Error('無法解析時間格式');
              }
            }
          }
        } catch (timeError) {
          console.error('時間格式轉換錯誤:', timeError);
          alert(`時間格式錯誤: ${timeError instanceof Error ? timeError.message : '無效的時間格式'}`);
          return;
        }
      }

      console.log('準備更新的資料:', updateData);

      // 執行更新
      const result = await updateBooking(editingId, updateData);
      console.log('更新結果:', result);

      // 重新載入資料
      await loadBookings();
      
      // 清除編輯狀態
      setEditingId(null);
      setEditForm({});
      
      console.log('編輯儲存成功');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '儲存失敗';
      alert(`儲存失敗: ${errorMessage}`);
      console.error('儲存錯誤:', err);
      
      // 即使失敗也重新載入，以防部分更新成功
      try {
        await loadBookings();
      } catch (reloadError) {
        console.error('重新載入失敗:', reloadError);
      }
    }
  };

  // 刪除預約
  const handleDelete = async (id: string) => {
    if (!confirm('確定要刪除此預約嗎？')) return;

    try {
      await deleteBooking(id);
      await loadBookings();
    } catch (err) {
      alert(err instanceof Error ? err.message : '刪除失敗');
      console.error('刪除錯誤:', err);
    }
  };

  // 格式化時間
  const formatDateTime = (time: string) => {
    try {
      const date = new Date(time);
      return date.toLocaleString('zh-TW', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return time;
    }
  };

  // 計算未確認的預約數量
  const newBookingsCount = bookings.filter((b) => b.status === 'no').length;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-4">
            <h1 className="text-3xl font-bold text-gray-800">預約管理系統</h1>
            {/* 新預約數量氣泡 */}
            {newBookingsCount > 0 && (
              <div className="relative inline-flex items-center">
                {/* 外層脈衝動畫 - 大圈 */}
                <div className="absolute -top-2 -right-2 w-10 h-10 bg-red-500 rounded-full animate-ping opacity-75"></div>
                {/* 中層脈衝動畫 - 中圈 */}
                <div className="absolute -top-2 -right-2 w-10 h-10 bg-red-500 rounded-full animate-pulse opacity-50"></div>
                {/* 主氣泡 - 紅色漸層，明顯的陰影 */}
                <span className="relative z-10 inline-flex items-center justify-center bg-gradient-to-br from-red-500 via-red-600 to-red-700 text-white text-base font-extrabold rounded-full min-w-[2.5rem] h-10 px-3 shadow-2xl border-2 border-red-300 transform hover:scale-110 transition-all duration-300 animate-bounce">
                  {newBookingsCount > 99 ? '99+' : newBookingsCount}
                </span>
                {/* 閃爍光點效果 */}
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-300 rounded-full animate-pulse opacity-80 blur-sm"></div>
              </div>
            )}
          </div>
          <button
            onClick={loadBookings}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            🔄 重新載入
          </button>
        </div>

        {error && (
          <div className="mb-4 bg-red-100 border-2 border-red-400 text-red-800 px-4 py-3 rounded-lg">
            <p className="font-semibold">✗ {error}</p>
          </div>
        )}

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500"></div>
            <p className="mt-4 text-gray-600">載入中...</p>
          </div>
        ) : bookings.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">目前沒有任何預約</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white border border-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                    聯絡人
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                    電話
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                    寵物類型
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                    寵物名稱
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                    預約時間
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                    狀態
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                    備註
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                    操作
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {bookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-gray-50">
                    {editingId === booking.id ? (
                      <>
                        <td className="px-4 py-3 border-b">
                          <input
                            type="text"
                            value={editForm.c_name || ''}
                            onChange={(e) => setEditForm({ ...editForm, c_name: e.target.value })}
                            className="w-full px-2 py-1 border rounded"
                          />
                        </td>
                        <td className="px-4 py-3 border-b">
                          <input
                            type="text"
                            value={editForm.phone || ''}
                            onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                            className="w-full px-2 py-1 border rounded"
                          />
                        </td>
                        <td className="px-4 py-3 border-b">
                          <select
                            value={editForm.pet_type || '狗'}
                            onChange={(e) => setEditForm({ ...editForm, pet_type: e.target.value as '貓' | '狗' })}
                            className="w-full px-2 py-1 border rounded"
                          >
                            <option value="狗">狗</option>
                            <option value="貓">貓</option>
                          </select>
                        </td>
                        <td className="px-4 py-3 border-b">
                          <input
                            type="text"
                            value={editForm.pet_name || ''}
                            onChange={(e) => setEditForm({ ...editForm, pet_name: e.target.value })}
                            className="w-full px-2 py-1 border rounded"
                          />
                        </td>
                        <td className="px-4 py-3 border-b">
                          <input
                            type="datetime-local"
                            value={
                              editForm.time
                                ? (() => {
                                    try {
                                      const date = new Date(editForm.time);
                                      if (isNaN(date.getTime())) return '';
                                      // 轉換為本地時間的 datetime-local 格式
                                      const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
                                      return localDate.toISOString().slice(0, 16);
                                    } catch {
                                      return '';
                                    }
                                  })()
                                : ''
                            }
                            onChange={(e) => {
                              try {
                                const dateValue = e.target.value;
                                if (dateValue) {
                                  const isoString = new Date(dateValue).toISOString();
                                  setEditForm({ ...editForm, time: isoString });
                                } else {
                                  setEditForm({ ...editForm, time: '' });
                                }
                              } catch (err) {
                                console.error('時間轉換錯誤:', err);
                              }
                            }}
                            className="w-full px-2 py-1 border rounded"
                          />
                        </td>
                        <td className="px-4 py-3 border-b">
                          <select
                            value={editForm.status || 'no'}
                            onChange={(e) => setEditForm({ ...editForm, status: e.target.value as 'yes' | 'no' })}
                            className="w-full px-2 py-1 border rounded"
                          >
                            <option value="no">未確認</option>
                            <option value="yes">已確認</option>
                          </select>
                        </td>
                        <td className="px-4 py-3 border-b">
                          <input
                            type="text"
                            value={editForm.msg || ''}
                            onChange={(e) => setEditForm({ ...editForm, msg: e.target.value })}
                            className="w-full px-2 py-1 border rounded"
                          />
                        </td>
                        <td className="px-4 py-3 border-b">
                          <div className="flex gap-2">
                            <button
                              onClick={handleSaveEdit}
                              className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm"
                            >
                              儲存
                            </button>
                            <button
                              onClick={handleCancelEdit}
                              className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded text-sm"
                            >
                              取消
                            </button>
                          </div>
                        </td>
                      </>
                    ) : (
                      <>
                        <td className="px-4 py-3 border-b text-sm text-gray-900">{booking.c_name}</td>
                        <td className="px-4 py-3 border-b text-sm text-gray-900">{booking.phone}</td>
                        <td className="px-4 py-3 border-b text-sm text-gray-900">{booking.pet_type}</td>
                        <td className="px-4 py-3 border-b text-sm text-gray-900">{booking.pet_name}</td>
                        <td className="px-4 py-3 border-b text-sm text-gray-900">{formatDateTime(booking.time)}</td>
                        <td className="px-4 py-3 border-b">
                          <span
                            className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              booking.status === 'yes'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-yellow-100 text-yellow-800'
                            }`}
                          >
                            {booking.status === 'yes' ? '✓ 已確認' : '○ 未確認'}
                          </span>
                        </td>
                        <td className="px-4 py-3 border-b text-sm text-gray-600 max-w-xs truncate">
                          {booking.msg || '-'}
                        </td>
                        <td className="px-4 py-3 border-b">
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleUpdateStatus(booking.id!, booking.status === 'yes' ? 'no' : 'yes')}
                              className={`px-3 py-1 rounded text-sm transition-colors ${
                                booking.status === 'yes'
                                  ? 'bg-yellow-500 hover:bg-yellow-600 text-white'
                                  : 'bg-green-500 hover:bg-green-600 text-white'
                              }`}
                            >
                              {booking.status === 'yes' ? '取消確認' : '確認'}
                            </button>
                            <button
                              onClick={() => handleStartEdit(booking)}
                              className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm"
                            >
                              編輯
                            </button>
                            <button
                              onClick={() => handleDelete(booking.id!)}
                              className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                            >
                              刪除
                            </button>
                          </div>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="mt-6 text-sm text-gray-600">
          <p>總計：{bookings.length} 筆預約</p>
          <p>
            已確認：{bookings.filter((b) => b.status === 'yes').length} 筆 | 未確認：
            {bookings.filter((b) => b.status === 'no').length} 筆
          </p>
        </div>
      </div>
    </div>
  );
}
