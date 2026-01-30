import { jwtDecode } from "jwt-decode";
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { TopNav } from '../components/TopNav';
import { EmptyState } from '../components/EmptyState';
import { LinkRow } from '../components/LinkRow';
import { CreateLinkModal } from '../components/CreateLinkModal';
import { EditLinkModal } from '../components/EditLinkModal';
import { ChangeShortUrlModal } from '../components/ChangeShortUrlModal';
import { HistoryModal } from '../components/HistoryModal';
import { api, storage, type ShortLink, APP_HOST } from '../utils/api';
import { useToast } from '../components/Toast';
import { Loader2 } from 'lucide-react';

export function Dashboard() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [userEmail, setUserEmail] = useState("");
  const [links, setLinks] = useState<ShortLink[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Modals state
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isChangeShortUrlModalOpen, setIsChangeShortUrlModalOpen] = useState(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
  const [selectedLink, setSelectedLink] = useState<ShortLink | null>(null);

  useEffect(() => {
    const token = storage.getToken();
    if (!token) {
      navigate('/auth/sign-in');
      return;
    }

    const decoded = jwtDecode<{ sub: string }>(token);
    setUserEmail(decoded.sub || "");

    loadLinks();
  }, [navigate]);

  const loadLinks = async () => {
    setIsLoading(true);
    try {
      const data = await api.getLinks();
      setLinks(data);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Error al cargar los enlaces';
      showToast(message, 'error');

      if (message.includes('autorizado')) {
        storage.removeToken();
        navigate('/auth/sign-in');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    storage.removeToken();
    navigate('/auth/sign-in');
    showToast('Sesión cerrada correctamente', 'success');
  };

  const handleEdit = (link: ShortLink) => {
    setSelectedLink(link);
    setIsEditModalOpen(true);
  };

  const handleChangeShortUrl = (link: ShortLink) => {
    setSelectedLink(link);
    setIsChangeShortUrlModalOpen(true);
  };

  const handleViewHistory = (link: ShortLink) => {
    setSelectedLink(link);
    setIsHistoryModalOpen(true);
  };

  const handleSuccess = () => {
    loadLinks();
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg-muted)]">
      <TopNav
        userEmail={userEmail}
        onCreateLink={() => setIsCreateModalOpen(true)}
        onLogout={handleLogout}
      />

      <main className="container py-8">
        {/* Header */}
        <div className="mb-8">
          <h2 className="mb-2">Mis enlaces</h2>
          <p className="text-[var(--color-text-secondary)]">
            Gestiona todos tus enlaces cortos en un solo lugar
          </p>
        </div>

        {/* Content */}
        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="w-8 h-8 text-[var(--color-primary)] animate-spin" />
          </div>
        ) : links.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-[var(--color-border)]">
            <EmptyState
              title="No tienes enlaces aún"
              description="Crea tu primer enlace corto para comenzar a compartir y rastrear tus URLs"
              actionLabel="Crear primer enlace"
              onAction={() => setIsCreateModalOpen(true)}
            />
          </div>
        ) : (
          <>
            {/* Desktop Table Header */}
            <div className="hidden md:grid md:grid-cols-12 md:gap-4 mb-3 px-4">
              <div className="col-span-3">
                <p className="text-xs font-medium text-[var(--color-text-muted)] uppercase tracking-wide">
                  Código corto
                </p>
              </div>
              <div className="col-span-5">
                <p className="text-xs font-medium text-[var(--color-text-muted)] uppercase tracking-wide">
                  Destino
                </p>
              </div>
              <div className="col-span-2">
                <p className="text-xs font-medium text-[var(--color-text-muted)] uppercase tracking-wide">
                  Última modificación
                </p>
              </div>
              <div className="col-span-2 text-right">
                <p className="text-xs font-medium text-[var(--color-text-muted)] uppercase tracking-wide">
                  Acciones
                </p>
              </div>
            </div>

            {/* Links List */}
            <div className="space-y-3">
              {links.map((link) => (
                <LinkRow
                  key={link.id}
                  link={link}
                  onEdit={handleEdit}
                  onChangeShortUrl={handleChangeShortUrl}
                  onViewHistory={handleViewHistory}
                  appHost={APP_HOST}
                />
              ))}
            </div>

            {/* Stats */}
            <div className="mt-8 p-4 bg-white rounded-lg border border-[var(--color-border)]">
              <p className="text-sm text-[var(--color-text-secondary)]">
                Total de enlaces: <span className="font-medium text-[var(--color-text-primary)]">{links.length}</span>
              </p>
            </div>
          </>
        )}
      </main>

      {/* Modals */}
      <CreateLinkModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSuccess={handleSuccess}
      />

      <EditLinkModal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedLink(null);
        }}
        onSuccess={handleSuccess}
        link={selectedLink}
      />

      <ChangeShortUrlModal
        isOpen={isChangeShortUrlModalOpen}
        onClose={() => {
          setIsChangeShortUrlModalOpen(false);
          setSelectedLink(null);
        }}
        onSuccess={handleSuccess}
        link={selectedLink}
      />

      <HistoryModal
        isOpen={isHistoryModalOpen}
        onClose={() => {
          setIsHistoryModalOpen(false);
          setSelectedLink(null);
        }}
        link={selectedLink}
      />
    </div>
  );
}
