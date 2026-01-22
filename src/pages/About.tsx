import Header from '../components/Header';

export default function About() {
  return (
    <div className="space-y-8">
      {/* 頂部圖片裝飾 */}
      <Header imageSrc="/images/c5.jpg" alt="關於妮可" />

      {/* 內容區塊 */}
      <div className="bg-white rounded-lg shadow-md p-8 md:p-12 space-y-6">
        <h1 className="text-4xl font-bold text-gray-800 text-center mb-8">關於妮可</h1>
        
        <div className="prose max-w-none space-y-6">
          <div className="bg-pink-50 rounded-lg p-6 border-l-4 border-pink-500">
            <h2 className="text-2xl font-semibold text-pink-700 mb-4">💕 開店的初衷</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              開設妮可寵物美容的初衷，是因為我們深深愛著自己的狗寶貝。我們理解每一位毛孩家長的心情，
              希望為您的毛孩提供一個溫馨、安全、舒適的環境。
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <div className="bg-white border-2 border-pink-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-gray-800 mb-3">🏡 溫馨環境</h3>
              <p className="text-gray-600">
                我們精心打造一個讓毛孩感到安心、舒適的空間，就像在家一樣溫暖。
              </p>
            </div>

            <div className="bg-white border-2 border-pink-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-gray-800 mb-3">🛡️ 安全第一</h3>
              <p className="text-gray-600">
                安全是我們最重視的環節，所有設備和流程都經過嚴格把關，確保毛孩的安全。
              </p>
            </div>

            <div className="bg-white border-2 border-pink-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-gray-800 mb-3">💆 舒適體驗</h3>
              <p className="text-gray-600">
                我們用心對待每一位毛孩，讓牠們在服務過程中感受到滿滿的愛與關懷。
              </p>
            </div>

            <div className="bg-white border-2 border-pink-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-gray-800 mb-3">❤️ 專業服務</h3>
              <p className="text-gray-600">
                擁有豐富經驗的專業團隊，為您的毛孩提供最優質的服務品質。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
