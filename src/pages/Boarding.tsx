import Header from '../components/Header';

export default function Boarding() {
  const features = [
    {
      title: '安全環境',
      description: '24小時監控，確保毛孩的安全',
      icon: '🔒',
    },
    {
      title: '舒適空間',
      description: '寬敞舒適的住宿空間，讓毛孩有足夠的活動空間',
      icon: '🏠',
    },
    {
      title: '專業照顧',
      description: '經驗豐富的照顧人員，隨時關注毛孩的狀況',
      icon: '👨‍⚕️',
    },
    {
      title: '定期活動',
      description: '安排適當的活動時間，讓毛孩保持身心健康',
      icon: '🎾',
    },
  ];

  return (
    <div className="space-y-8">
      {/* 頂部圖片裝飾 */}
      <Header imageSrc="/images/c3.jpg" alt="寵物住宿服務" />

      {/* 內容區塊 */}
      <div className="bg-white rounded-lg shadow-md p-8 md:p-12">
        <h1 className="text-4xl font-bold text-gray-800 text-center mb-8">寵物住宿服務</h1>
        
        <div className="mb-8 bg-blue-50 rounded-lg p-6 border-l-4 border-blue-500">
          <p className="text-lg text-gray-700 leading-relaxed">
            當您需要外出時，讓您的毛孩在我們這裡享受安全、舒適的住宿環境。
            我們提供專業的照顧服務，讓您安心出門，毛孩開心住宿！
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6 border-2 border-blue-200 hover:border-blue-400 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1"
            >
              <div className="text-5xl mb-4 animate-pulse">{feature.icon}</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-3">{feature.title}</h2>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-4">
          <div className="bg-white border-2 border-gray-200 rounded-lg p-4 text-center">
            <div className="text-3xl mb-2">📋</div>
            <h3 className="font-bold text-gray-800">預約確認</h3>
            <p className="text-sm text-gray-600 mt-2">提前預約確保有位置</p>
          </div>
          <div className="bg-white border-2 border-gray-200 rounded-lg p-4 text-center">
            <div className="text-3xl mb-2">📞</div>
            <h3 className="font-bold text-gray-800">隨時聯繫</h3>
            <p className="text-sm text-gray-600 mt-2">可隨時了解毛孩狀況</p>
          </div>
          <div className="bg-white border-2 border-gray-200 rounded-lg p-4 text-center">
            <div className="text-3xl mb-2">❤️</div>
            <h3 className="font-bold text-gray-800">用心照顧</h3>
            <p className="text-sm text-gray-600 mt-2">像照顧自己的毛孩一樣</p>
          </div>
        </div>
      </div>
    </div>
  );
}
