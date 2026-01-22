import { useState } from 'react';
import Header from '../components/Header';
import { createBooking } from '../services/supabase';
import type { BookingFormData } from '../types/booking';

export default function Booking() {
  const [formData, setFormData] = useState<BookingFormData>({
    c_name: '',
    phone: '',
    pet_type: '狗',
    pet_name: '',
    time: '',
    msg: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);
    setErrorMessage('');

    try {
      // 將 datetime-local 格式轉換為 ISO 格式
      const timeISO = formData.time ? new Date(formData.time).toISOString() : '';

      await createBooking({
        c_name: formData.c_name.trim(),
        phone: formData.phone.trim(),
        pet_type: formData.pet_type,
        pet_name: formData.pet_name.trim(),
        time: timeISO,
        status: 'no', // 預設為未確認
        msg: formData.msg?.trim() || '',
      });

      setSubmitStatus('success');
      
      // 清空表單
      setFormData({
        c_name: '',
        phone: '',
        pet_type: '狗',
        pet_name: '',
        time: '',
        msg: '',
      });

      // 3秒後清除成功訊息
      setTimeout(() => {
        setSubmitStatus(null);
      }, 3000);
    } catch (error) {
      setSubmitStatus('error');
      const errorMsg = error instanceof Error ? error.message : '預約失敗，請稍後再試';
      setErrorMessage(errorMsg);
      console.error('預約錯誤:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* 頂部圖片裝飾 */}
      <Header imageSrc="/images/c4.jpg" alt="線上預約" />

      {/* 表單區塊 */}
      <div className="bg-white rounded-lg shadow-md p-8 md:p-12 max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 text-center mb-8">線上預約</h1>

        {submitStatus === 'success' && (
          <div className="mb-6 bg-green-100 border-2 border-green-400 text-green-800 px-4 py-3 rounded-lg">
            <p className="font-semibold">✓ 預約成功！我們會盡快與您聯繫確認。</p>
          </div>
        )}

        {submitStatus === 'error' && (
          <div className="mb-6 bg-red-100 border-2 border-red-400 text-red-800 px-4 py-3 rounded-lg">
            <p className="font-semibold">✗ {errorMessage}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="c_name" className="block text-sm font-medium text-gray-700 mb-2">
              聯絡人姓名 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="c_name"
              name="c_name"
              value={formData.c_name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
              聯絡電話 <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
            />
          </div>

          <div>
            <label htmlFor="pet_type" className="block text-sm font-medium text-gray-700 mb-2">
              寵物類型 <span className="text-red-500">*</span>
            </label>
            <select
              id="pet_type"
              name="pet_type"
              value={formData.pet_type}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
            >
              <option value="狗">狗</option>
              <option value="貓">貓</option>
            </select>
          </div>

          <div>
            <label htmlFor="pet_name" className="block text-sm font-medium text-gray-700 mb-2">
              寵物名稱 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="pet_name"
              name="pet_name"
              value={formData.pet_name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
            />
          </div>

          <div>
            <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-2">
              預約時間 <span className="text-red-500">*</span>
            </label>
            <input
              type="datetime-local"
              id="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
            />
          </div>

          <div>
            <label htmlFor="msg" className="block text-sm font-medium text-gray-700 mb-2">
              備註訊息
            </label>
            <textarea
              id="msg"
              name="msg"
              value={formData.msg}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {isSubmitting ? '提交中...' : '提交預約'}
          </button>
        </form>
      </div>
    </div>
  );
}
