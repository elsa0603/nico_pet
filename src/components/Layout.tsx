import FloatingButton from './FloatingButton';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: string;
  onNavigate: (page: string) => void;
  onBookingClick: () => void;
}

export default function Layout({ children, currentPage, onNavigate, onBookingClick }: LayoutProps) {
  const navItems = [
    { id: 'home', label: '首頁' },
    { id: 'about', label: '關於妮可' },
    { id: 'grooming', label: '寵物美容' },
    { id: 'boarding', label: '寵物住宿' },
    { id: 'booking', label: '線上預約' },
    { id: 'admin', label: '管理後台', adminOnly: true },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 導航列 */}
      <nav className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-pink-500">妮可寵物美容</h1>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      currentPage === item.id
                        ? item.id === 'admin'
                          ? 'bg-blue-500 text-white'
                          : 'bg-pink-500 text-white'
                        : item.id === 'admin'
                        ? 'text-blue-600 hover:bg-blue-100'
                        : 'text-gray-700 hover:bg-pink-100 hover:text-pink-600'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
            {/* 手機版選單按鈕 */}
            <div className="md:hidden">
              <select
                value={currentPage}
                onChange={(e) => onNavigate(e.target.value)}
                className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-pink-500 focus:border-pink-500 rounded-md"
              >
                {navItems.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </nav>

      {/* 主要內容 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* 浮動預約按鈕（管理頁面不顯示） */}
      {currentPage !== 'admin' && <FloatingButton onClick={onBookingClick} />}
    </div>
  );
}
