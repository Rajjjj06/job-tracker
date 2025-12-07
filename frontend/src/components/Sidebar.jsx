import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Briefcase,
  Calendar,
  User,
  PlusCircle,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

const menuItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Jobs', path: '/jobs', icon: Briefcase },
  { name: 'Add Job', path: '/add-job', icon: PlusCircle },
  { name: 'Calendar', path: '/calendar', icon: Calendar },
  { name: 'Profile', path: '/profile', icon: User },
];

export const Sidebar = ({ isOpen, onClose, isCollapsed, onToggleCollapse }) => {
  const location = useLocation();

  return (
    <>
      {/* Sidebar - Only visible on desktop */}
      <aside
        className={cn(
          'hidden lg:flex lg:flex-col fixed top-0 left-0 z-50 h-screen bg-card border-r transition-all duration-300 ease-in-out',
          // Desktop: always visible
          'lg:translate-x-0'
        )}
        style={{
          width: isCollapsed ? '80px' : '256px'
        }}
      >
        <div className={cn(
          'flex items-center justify-between border-b',
          isCollapsed ? 'p-3 sm:p-4' : 'p-4 sm:p-6'
        )}>
          <div className={cn(
            'flex items-center gap-2',
            isCollapsed && 'justify-center w-full'
          )}>
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
              <Briefcase className="w-5 h-5 text-primary-foreground" />
            </div>
            {!isCollapsed && (
              <span className="font-semibold text-lg whitespace-nowrap">JobTracker</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {/* Collapse button - only visible on desktop */}
            <button
              onClick={onToggleCollapse}
              className="hidden lg:flex p-1.5 hover:bg-accent rounded-md transition-colors text-muted-foreground hover:text-foreground"
              title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {isCollapsed ? (
                <ChevronRight className="w-5 h-5" />
              ) : (
                <ChevronLeft className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        <div className="flex flex-col h-full">
          <nav className={cn('space-y-2 flex-1', isCollapsed ? 'p-2 sm:p-3' : 'p-3 sm:p-4')}>
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    'flex items-center gap-3 rounded-lg transition-colors group relative',
                    isCollapsed ? 'justify-center px-3 py-3' : 'px-4 py-3',
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'hover:bg-accent text-muted-foreground hover:text-foreground'
                  )}
                  title={isCollapsed ? item.name : ''}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  {!isCollapsed && (
                    <span className="font-medium whitespace-nowrap">{item.name}</span>
                  )}
                  {isCollapsed && (
                    <span className="absolute left-full ml-2 px-2 py-1 bg-popover text-popover-foreground text-sm rounded-md shadow-md opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 transition-opacity">
                      {item.name}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
          
          {/* Collapse button at bottom - only visible on desktop */}
          <div className={cn('border-t hidden lg:block', isCollapsed ? 'p-2 sm:p-3' : 'p-3 sm:p-4')}>
            <button
              onClick={onToggleCollapse}
              className={cn(
                'w-full flex items-center gap-3 rounded-lg px-4 py-3 transition-colors hover:bg-accent text-muted-foreground hover:text-foreground',
                isCollapsed && 'justify-center px-3'
              )}
              title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {isCollapsed ? (
                <ChevronRight className="w-5 h-5" />
              ) : (
                <>
                  <ChevronLeft className="w-5 h-5" />
                  <span className="font-medium whitespace-nowrap">Collapse</span>
                </>
              )}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
