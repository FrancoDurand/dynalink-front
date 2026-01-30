import React, { useState } from 'react';
import { Copy, ExternalLink, Edit, History, Link2, MoreVertical, Check } from 'lucide-react';
import { type ShortLink } from '../utils/api';
import { IconButton } from './Button';

interface LinkRowProps {
  link: ShortLink;
  onEdit: (link: ShortLink) => void;
  onChangeShortUrl: (link: ShortLink) => void;
  onViewHistory: (link: ShortLink) => void;
  appHost: string;
}

export function LinkRow({ link, onEdit, onChangeShortUrl, onViewHistory, appHost }: LinkRowProps) {
  const [showActions, setShowActions] = useState(false);
  const [copied, setCopied] = useState(false);

  const latestHistory = link.history[link.history.length - 1];
  const shortCode = link.shortUrl.replace('/links/', '');
  const fullUrl = `https://${appHost}${link.shortUrl}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleOpen = () => {
    window.open(latestHistory.to, '_blank');
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `Hace ${diffMins} min`;
    if (diffHours < 24) return `Hace ${diffHours}h`;
    if (diffDays < 7) return `Hace ${diffDays}d`;

    return date.toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'short',
      year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
    });
  };

  return (
    <div className="bg-white rounded-lg border border-[var(--color-border)] p-4 hover:shadow-md transition-shadow">
      {/* Mobile Layout */}
      <div className="md:hidden">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-[var(--color-primary)]/10 text-[var(--color-primary)] rounded text-xs font-medium">
                <Link2 className="w-3 h-3" />
                {shortCode}
              </span>
              <button
                onClick={handleCopy}
                className="text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors"
                title="Copiar enlace"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-[var(--color-success)]" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
            <p className="text-sm text-[var(--color-text-secondary)] truncate mb-1">
              {latestHistory.to}
            </p>
            <p className="text-xs text-[var(--color-text-muted)]">
              {formatDate(latestHistory.createdAt)}
            </p>
          </div>

          <div className="relative">
            <IconButton onClick={() => setShowActions(!showActions)}>
              <MoreVertical className="w-5 h-5" />
            </IconButton>

            {showActions && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setShowActions(false)}
                />
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-[var(--color-border)] py-1 z-20">
                  <button
                    onClick={() => { onEdit(link); setShowActions(false); }}
                    className="w-full flex items-center gap-3 px-4 py-2 hover:bg-[var(--color-bg-muted)] transition-colors text-left"
                  >
                    <Edit className="w-4 h-4" />
                    <span>Editar destino</span>
                  </button>
                  <button
                    onClick={() => { onChangeShortUrl(link); setShowActions(false); }}
                    className="w-full flex items-center gap-3 px-4 py-2 hover:bg-[var(--color-bg-muted)] transition-colors text-left"
                  >
                    <Link2 className="w-4 h-4" />
                    <span>Cambiar código</span>
                  </button>
                  <button
                    onClick={() => { onViewHistory(link); setShowActions(false); }}
                    className="w-full flex items-center gap-3 px-4 py-2 hover:bg-[var(--color-bg-muted)] transition-colors text-left"
                  >
                    <History className="w-4 h-4" />
                    <span>Ver historial</span>
                  </button>
                  <button
                    onClick={() => { handleOpen(); setShowActions(false); }}
                    className="w-full flex items-center gap-3 px-4 py-2 hover:bg-[var(--color-bg-muted)] transition-colors text-left"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Abrir destino</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Desktop Layout */}
      <div className="hidden md:grid md:grid-cols-12 md:gap-4 md:items-center">
        <div className="col-span-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-[var(--color-primary)]/10 text-[var(--color-primary)] rounded text-sm font-medium">
              <Link2 className="w-3 h-3" />
              {shortCode}
            </span>
            <button
              onClick={handleCopy}
              className="text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors"
              title="Copiar enlace"
            >
              {copied ? (
                <Check className="w-4 h-4 text-[var(--color-success)]" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        <div className="col-span-5">
          <p className="text-sm text-[var(--color-text-secondary)] truncate" title={latestHistory.to}>
            {latestHistory.to}
          </p>
        </div>

        <div className="col-span-2">
          <p className="text-sm text-[var(--color-text-muted)]">
            {formatDate(latestHistory.createdAt)}
          </p>
        </div>

        <div className="col-span-2 flex items-center justify-end gap-1">
          <IconButton onClick={() => onEdit(link)} title="Editar destino">
            <Edit className="w-4 h-4" />
          </IconButton>
          <IconButton onClick={() => onChangeShortUrl(link)} title="Cambiar código corto">
            <Link2 className="w-4 h-4" />
          </IconButton>
          <IconButton onClick={() => onViewHistory(link)} title="Ver historial">
            <History className="w-4 h-4" />
          </IconButton>
          <IconButton onClick={handleOpen} title="Abrir destino">
            <ExternalLink className="w-4 h-4" />
          </IconButton>
        </div>
      </div>
    </div>
  );
}
