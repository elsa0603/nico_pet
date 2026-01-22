import { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Grooming from './pages/Grooming';
import Boarding from './pages/Boarding';
import Booking from './pages/Booking';
import Admin from './pages/Admin';

type Page = 'home' | 'about' | 'grooming' | 'boarding' | 'booking' | 'admin';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  // 檢查 URL 參數，如果是 /admin 則顯示管理頁面
  useEffect(() => {
    const path = window.location.pathname;
    if (path === '/admin' || path.includes('admin')) {
      setCurrentPage('admin');
    }
  }, []);

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // 更新 URL（不重新載入頁面）
    if (page === 'admin') {
      window.history.pushState({}, '', '/admin');
    } else {
      window.history.pushState({}, '', '/');
    }
  };

  const handleBookingClick = () => {
    setCurrentPage('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={handleNavigate} />;
      case 'about':
        return <About />;
      case 'grooming':
        return <Grooming />;
      case 'boarding':
        return <Boarding />;
      case 'booking':
        return <Booking />;
      case 'admin':
        return <Admin />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <Layout
      currentPage={currentPage}
      onNavigate={handleNavigate}
      onBookingClick={handleBookingClick}
    >
      {renderPage()}
    </Layout>
  );
}

export default App;
