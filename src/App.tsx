import React from 'react';
import { X } from 'lucide-react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import Anomalies from './pages/Anomalies';
import Trends from './pages/Trends';
import Preferences from './pages/Preferences';
import Help from './pages/Help';
import Footer from './components/Footer';
import WelcomeBanner from './components/WelcomeBanner';

function App() {
  const [showBanner, setShowBanner] = React.useState(true);
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const [currentPage, setCurrentPage] = React.useState('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'analytics':
        return <Analytics />;
      case 'anomalies':
        return <Anomalies />;
      case 'trends':
        return <Trends />;
      case 'preferences':
        return <Preferences />;
      case 'help':
        return <Help />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {showBanner && (
        <WelcomeBanner onDismiss={() => setShowBanner(false)} />
      )}
      <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar 
          isOpen={sidebarOpen} 
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
        <main className="flex-1 overflow-auto p-6">
          {renderPage()}
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default App;