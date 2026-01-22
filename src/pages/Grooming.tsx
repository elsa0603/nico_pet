import Header from '../components/Header';

export default function Grooming() {
  const services = [
    {
      title: '專業剪毛',
      description: '根據毛孩的品種和需求，提供專業的剪毛服務，讓您的毛孩煥然一新',
      icon: '✂️',
    },
    {
      title: '剪指甲',
      description: '安全、專業的指甲修剪服務，避免過長指甲造成的不適',
      icon: '💅',
    },
    {
      title: '洗澡清潔',
      description: '使用溫和的寵物專用洗劑，徹底清潔毛孩的毛髮和皮膚',
      icon: '🛁',
    },
    {
      title: '耳朵清潔',
      description: '專業的耳朵清潔服務，預防耳部疾病',
      icon: '👂',
    },
  ];

  return (
    <div className="space-y-8">
      {/* 頂部圖片裝飾 */}
      <Header imageSrc="/images/c1.jpg" alt="寵物美容服務" />

      {/* 內容區塊 */}
      <div className="bg-white rounded-lg shadow-md p-8 md:p-12">
        <h1 className="text-4xl font-bold text-gray-800 text-center mb-8">寵物美容服務</h1>
        
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-lg p-6 border-2 border-pink-200 hover:border-pink-400 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1"
            >
              <div className="text-5xl mb-4 animate-bounce">{service.icon}</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-3">{service.title}</h2>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-pink-100 rounded-lg p-6 text-center">
          <p className="text-lg text-gray-700 mb-4">
            我們提供專業、細心的美容服務，讓您的毛孩不僅看起來漂亮，更感到舒適愉快！
          </p>
          <p className="text-gray-600">
            歡迎透過線上預約系統預約服務，我們會為您的毛孩安排最適合的時間。
          </p>
        </div>
      </div>
    </div>
  );
}
