import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { LayoutDashboard, CheckSquare, BookOpen, Target, Calendar, Zap, Settings, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';

interface SidebarProps {
  currentPath: string;
  isOpen?: boolean;
  onClose?: () => void;
}

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: CheckSquare, label: 'Tarefas', path: '/tasks' },
  { icon: BookOpen, label: 'Matérias', path: '/subjects' },
  { icon: Target, label: 'Metas', path: '/goals' },
  { icon: Calendar, label: 'Calendário', path: '/calendar' },
  { icon: Zap, label: 'Pomodoro', path: '/pomodoro' },
];

export default function Sidebar({ currentPath, isOpen = true, onClose }: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 sm:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed sm:static left-0 top-0 h-screen w-64 bg-background border-r border-border flex flex-col transition-transform duration-300 z-40',
          !isOpen && '-translate-x-full sm:translate-x-0'
        )}
      >
        {/* Header */}
        <div className="p-6 border-b border-border flex items-center justify-between">
          <h2 className="text-lg font-bold text-foreground">Menu</h2>
          <button
            onClick={onClose}
            className="sm:hidden p-1 hover:bg-secondary rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPath === item.path;
            return (
              <Link key={item.path} href={item.path}>
                <Button
                  variant={isActive ? 'default' : 'ghost'}
                  className={cn(
                    'w-full justify-start gap-3 rounded-lg',
                    isActive && 'bg-primary text-primary-foreground'
                  )}
                  onClick={onClose}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Button>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-border space-y-2">
          <Link href="/settings">
            <Button variant="ghost" className="w-full justify-start gap-3 rounded-lg">
              <Settings className="w-5 h-5" />
              <span>Configurações</span>
            </Button>
          </Link>
        </div>
      </aside>
    </>
  );
}
