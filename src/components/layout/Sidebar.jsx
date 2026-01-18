import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import { LayoutDashboard, UtensilsCrossed, Wine, FolderTree, ShoppingCart, LogOut, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useAuth } from '@/context/AuthContext';

const Sidebar = ({ collapsed, onToggle, mobileOpen, onMobileClose }) => {
  const location = useLocation();
  const sidebarRef = useRef(null);
  const { logout } = useAuth();

  useEffect(() => {
    if (sidebarRef.current) {
      gsap.to(sidebarRef.current, {
        width: collapsed ? '80px' : '260px',
        duration: 0.3,
        ease: 'power2.inOut',
      });
    }
  }, [collapsed]);

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: UtensilsCrossed, label: 'Plats', path: '/menu?tab=plats' },
    { icon: Wine, label: 'Boissons', path: '/menu?tab=boissons' },
    { icon: FolderTree, label: 'Catégories', path: '/menu?tab=categories' },
    { icon: ShoppingCart, label: 'Commandes', path: '/orders' },
  ];

  const isActive = (path) => {
    if (path.includes('?tab=')) {
      const [basePath, query] = path.split('?');
      return location.pathname === basePath && location.search.includes(query.split('=')[1]);
    }
    return location.pathname === path;
  };

  return (
    <>
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-gray-900/50 z-40 lg:hidden"
          onClick={onMobileClose}
        />
      )}

    {/* Sidebar */}
    <aside
        ref={sidebarRef}
        className={`
          fixed lg:relative inset-y-0 left-0 z-50
          bg-tertiary text-tertiary-foreground
          border-r border-gray-700
          transition-transform duration-300 ease-in-out
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          ${collapsed ? 'w-20' : 'w-[260px]'}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Logo Area */}
          <div className="flex items-center justify-between h-16 px-4 border-b border-gray-700">
            {!collapsed && (
              <Link to="/dashboard" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <UtensilsCrossed className="w-5 h-5 text-primary-foreground" strokeWidth={2} />
                </div>
                <span className="text-lg font-semibold text-tertiary-foreground">MammaPalermo</span>
              </Link>
            )}
            {collapsed && (
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center mx-auto">
                <UtensilsCrossed className="w-5 h-5 text-primary-foreground" strokeWidth={2} />
              </div>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={onMobileClose}
              className="lg:hidden text-tertiary-foreground hover:bg-gray-700 hover:text-tertiary-foreground"
            >
              <X className="w-5 h-5" strokeWidth={2} />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto py-4 px-2">
            <div className="space-y-1">
              {menuItems.map((item, index) => {
                const Icon = item.icon;
                const active = isActive(item.path);
                return (
                  <Link
                    key={index}
                    to={item.path}
                    onClick={onMobileClose}
                    className={`
                      flex items-center px-3 py-3 rounded-lg
                      transition-colors duration-200
                      ${
                        active
                          ? 'bg-primary text-primary-foreground'
                          : 'text-tertiary-foreground hover:bg-gray-700 hover:text-tertiary-foreground'
                      }
                      ${collapsed ? 'justify-center' : 'space-x-3'}
                    `}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" strokeWidth={2} />
                    {!collapsed && <span className="text-sm font-medium">{item.label}</span>}
                  </Link>
                );
              })}
            </div>
          </nav>

                 <Separator className="bg-gray-700" />

          {/* Footer */}
          <div className="p-4">
            <Button
              variant="ghost"
              onClick={logout}
              className={`
                w-full bg-transparent text-tertiary-foreground hover:bg-gray-700 hover:text-tertiary-foreground
                ${collapsed ? 'justify-center px-0' : 'justify-start'}
              `}
            >
              <LogOut className="w-5 h-5 flex-shrink-0" strokeWidth={2} />
              {!collapsed && <span className="ml-3 text-sm font-medium">Déconnexion</span>}
            </Button>
          </div>

          {/* Toggle Button - Desktop Only */}
          <div className="hidden lg:block absolute -right-3 top-20">
            <Button
              variant="outline"
              size="icon"
              onClick={onToggle}
              className="w-6 h-6 rounded-full bg-background text-foreground border-border hover:bg-accent hover:text-accent-foreground"
            >
              {collapsed ? (
                <ChevronRight className="w-4 h-4" strokeWidth={2} />
              ) : (
                <ChevronLeft className="w-4 h-4" strokeWidth={2} />
              )}
            </Button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
 