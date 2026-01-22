import Header from '../components/Header';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const services = [
    {
      id: 'grooming',
      title: '寵物美容',
      description: '專業剪毛、剪指甲服務',
      image: '/images/c1.jpg',
    },
    {
      id: 'boarding',
      title: '寵物住宿',
      description: '安全舒適的住宿環境',
      image: '/images/c3.jpg',
    },
    {
      id: 'booking',
      title: '線上預約',
      description: '立即預約服務',
      image: '/images/c4.jpg',
    },
  ];

  return (
    <div className="space-y-12">
      {/* 頂部大面積圖片輪播 */}
      <Header 
        images={['/images/c6.png', '/images/c8.png', '/images/c9.png', '/images/c5.jpg']}
        alt="妮可寵物美容首頁"
        autoPlayInterval={4000}
      />

      {/* 服務項目區塊 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
        {services.map((service, index) => (
          <div
            key={service.id}
            onClick={() => onNavigate(service.id)}
            className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer group animate-fade-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="h-48 overflow-hidden">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">{service.title}</h2>
              <p className="text-gray-600">{service.description}</p>
              <button className="mt-4 text-pink-500 font-semibold hover:text-pink-600 transition-colors">
                了解更多 →
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 歡迎訊息 */}
      <div className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-lg p-8 text-center animate-pulse">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">歡迎來到妮可寵物美容</h2>
        <p className="text-lg text-gray-700">
          我們提供專業、溫馨、安全的寵物服務，讓您的毛孩享受最舒適的照顧
        </p>
      </div>
    </div>
  );
}
