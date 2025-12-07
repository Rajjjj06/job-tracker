import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { cn } from '@/lib/utils';

export const Layout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(() => {
    // Check localStorage for saved preference
    const saved = localStorage.getItem('sidebarCollapsed');
    return saved ? JSON.parse(saved) : false;
  });
  const [isDesktop, setIsDesktop] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth >= 1024;
    }
    return false;
  });

  // Check if desktop on mount and resize
  useEffect(() => {
    const checkDesktop = () => {
      const isDesktopWidth = window.innerWidth >= 1024;
      setIsDesktop(isDesktopWidth);
      // Close sidebar on mobile when resizing to mobile
      if (!isDesktopWidth) {
        setIsSidebarOpen(false);
      }
    };
    
    checkDesktop();
    window.addEventListener('resize', checkDesktop);
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  // Close sidebar on mobile when route changes
  useEffect(() => {
    const handleRouteChange = () => {
      if (!isDesktop) {
        setIsSidebarOpen(false);
      }
    };
    
    // Close sidebar when navigating (handled by Sidebar's onClick={onClose} on links)
    // Also close on window resize to mobile
    if (!isDesktop) {
      setIsSidebarOpen(false);
    }
  }, [isDesktop]);

  // Save preference to localStorage
  useEffect(() => {
    localStorage.setItem('sidebarCollapsed', JSON.stringify(isSidebarCollapsed));
  }, [isSidebarCollapsed]);

  const getMarginLeft = () => {
    if (!isDesktop) return '0px';
    return isSidebarCollapsed ? '80px' : '256px';
  };

  const getContentWidth = () => {
    if (!isDesktop) return '100%';
    return isSidebarCollapsed ? 'calc(100% - 80px)' : 'calc(100% - 256px)';
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />

      <div 
        className="transition-all duration-300 ease-in-out w-full"
        style={{ 
          marginLeft: getMarginLeft(),
          width: getContentWidth()
        }}
      >
        <Navbar 
          onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)} 
          isMobileMenuOpen={isSidebarOpen}
        />

        <main className="p-4 sm:p-6 lg:p-8 w-full max-w-[1920px] mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
