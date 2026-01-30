import React from 'react';
import { Link, LogOut, Plus } from 'lucide-react';
import { Button } from './Button';

interface TopNavProps {
  onCreateLink?: () => void;
  onLogout?: () => void;
  userEmail?: string;
}

export function TopNav({ onCreateLink, onLogout, userEmail }: TopNavProps) {
  return (
    <nav className="bg-white border-b border-[var(--color-border)] sticky top-0 z-40">
      <div className="container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] rounded-lg flex items-center justify-center">
              <Link className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-semibold">Dynalink</span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {onCreateLink && (
              <Button onClick={onCreateLink} size="md" className="hidden sm:flex">
                <Plus className="w-4 h-4" />
                Crear enlace
              </Button>
            )}
            
            {onCreateLink && (
              <Button onClick={onCreateLink} size="md" className="sm:hidden p-2">
                <Plus className="w-5 h-5" />
              </Button>
            )}

            {/* User Avatar */}
            {userEmail && (
              <div className="flex items-center gap-3 pl-3 border-l border-[var(--color-border)]">
                <div className="hidden sm:flex items-center gap-2">
                  <div className="w-8 h-8 bg-[var(--color-primary)] rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-medium">
                      {userEmail.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span className="text-sm text-[var(--color-text-secondary)] max-w-[150px] truncate">
                    {userEmail}
                  </span>
                </div>
                
                {onLogout && (
                  <button
                    onClick={onLogout}
                    className="text-[var(--color-text-secondary)] hover:text-[var(--color-danger)] transition-colors p-2 rounded-lg hover:bg-red-50"
                    aria-label="Cerrar sesión"
                    title="Cerrar sesión"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
