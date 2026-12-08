import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import {
  FaEnvelope,
  FaEnvelopeOpen,
  FaTrash,
  FaRegClock,
  FaPhone,
  FaUser,
  FaInbox,
  FaTimes,
  FaCheck,
  FaSyncAlt,
} from 'react-icons/fa';

function AdminMessagesComponent() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  // Mesajları getir
  const fetchMessages = async () => {
    try {
      setLoading(true);

      const res = await fetch('/api/contact/messages', {
        credentials: 'include',
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Mesajlar alınamadı.');
      }

      setMessages(data.messages || []);
    } catch (error) {
      console.error('Mesajları getirme hatası:', error);
      toast.error(error.message || 'Mesajlar yüklenirken hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  // Mesajı okundu olarak işaretle
  const markAsRead = async (id) => {
    try {
      setUpdatingId(id);

      const res = await fetch(`/api/contact/messages/${id}/read`, {
        method: 'PUT',
        credentials: 'include',
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Mesaj güncellenemedi.');
      }

      setMessages((prev) =>
        prev.map((item) =>
          item._id === id ? { ...item, isRead: true } : item
        )
      );

      setSelectedMessage((prev) =>
        prev?._id === id ? { ...prev, isRead: true } : prev
      );

      toast.success('Mesaj okundu olarak işaretlendi.');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setUpdatingId(null);
    }
  };

  // Mesajı sil
  const deleteMessage = async (id) => {
    const confirmed = window.confirm(
      'Bu mesajı kalıcı olarak silmek istediğinize emin misiniz?'
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);

      const res = await fetch(`/api/contact/messages/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Mesaj silinemedi.');
      }

      setMessages((prev) => prev.filter((item) => item._id !== id));

      setSelectedMessage((prev) =>
        prev?._id === id ? null : prev
      );

      toast.success('Mesaj başarıyla silindi.');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setDeletingId(null);
    }
  };

  // Tarih biçimlendirme
  const formatDate = (date) => {
    if (!date) return '-';

    return new Date(date).toLocaleString('tr-TR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const unreadCount = messages.filter((item) => !item.isRead).length;

  // Mesaj detayını aç
  const openMessage = (message) => {
    setSelectedMessage(message);

    if (!message.isRead) {
      markAsRead(message._id);
    }
  };

  return (
    <div className="space-y-6">

      {/* İSTATİSTİK KARTLARI */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#1B2B3D]">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#246B75]/10 text-xl text-[#246B75] dark:text-[#65B8B0]">
            <FaInbox />
          </div>

          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Toplam Mesaj
            </p>
            <h3 className="text-2xl font-extrabold text-[#17324D] dark:text-white">
              {messages.length}
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#1B2B3D]">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-xl text-amber-600 dark:bg-amber-500/10 dark:text-amber-400">
            <FaEnvelope />
          </div>

          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Okunmamış Mesaj
            </p>
            <h3 className="text-2xl font-extrabold text-[#17324D] dark:text-white">
              {unreadCount}
            </h3>
          </div>
        </div>

      </div>

      {/* MESAJ LİSTESİ */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-[#1B2B3D]">

        <div className="flex flex-col gap-3 border-b border-slate-100 p-5 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <h2 className="text-lg font-bold text-[#17324D] dark:text-[#F1F5F9]">
              Gelen Mesajlar
            </h2>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              İletişim formundan gönderilen mesajlar.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchMessages}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-[#246B75] transition hover:bg-[#246B75]/5 disabled:opacity-50 dark:border-white/10 dark:text-[#65B8B0]"
          >
            <FaSyncAlt className={loading ? 'animate-spin' : ''} />
            Yenile
          </button>

        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center gap-3 p-12">
            <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#246B75]/20 border-t-[#246B75]" />
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Mesajlar yükleniyor...
            </p>
          </div>
        ) : messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#246B75]/10 text-3xl text-[#246B75] dark:text-[#65B8B0]">
              <FaInbox />
            </div>

            <h3 className="text-lg font-bold text-[#17324D] dark:text-white">
              Henüz mesaj bulunmuyor
            </h3>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              İletişim formundan gönderilen mesajlar burada listelenecek.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-white/10">

            {messages.map((message) => (
              <div
                key={message._id}
                className={`flex flex-col gap-4 p-5 transition hover:bg-slate-50 dark:hover:bg-[#101C2B]/50 sm:flex-row sm:items-center sm:justify-between ${
                  !message.isRead
                    ? 'bg-[#246B75]/[0.035] dark:bg-[#65B8B0]/[0.035]'
                    : ''
                }`}
              >

                <button
                  type="button"
                  onClick={() => openMessage(message)}
                  className="flex min-w-0 flex-1 items-start gap-4 text-left"
                >
                  <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-lg ${
                    message.isRead
                      ? 'bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-300'
                      : 'bg-[#246B75]/10 text-[#246B75] dark:bg-[#65B8B0]/10 dark:text-[#65B8B0]'
                  }`}>
                    {message.isRead ? <FaEnvelopeOpen /> : <FaEnvelope />}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="truncate text-sm font-bold text-[#17324D] dark:text-white">
                        {message.name}
                      </h3>

                      {!message.isRead && (
                        <span className="rounded-full bg-[#246B75]/10 px-2.5 py-1 text-[10px] font-bold text-[#246B75] dark:bg-[#65B8B0]/10 dark:text-[#65B8B0]">
                          YENİ
                        </span>
                      )}
                    </div>

                    <p className="mt-1 truncate text-sm text-slate-500 dark:text-slate-400">
                      {message.email}
                    </p>

                    <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-300">
                      {message.message}
                    </p>

                    <p className="mt-2 flex items-center gap-2 text-xs text-slate-400">
                      <FaRegClock />
                      {formatDate(message.createdAt)}
                    </p>
                  </div>
                </button>

                <div className="flex shrink-0 items-center gap-2 sm:pl-4">

                  {!message.isRead && (
                    <button
                      type="button"
                      onClick={() => markAsRead(message._id)}
                      disabled={updatingId === message._id}
                      title="Okundu olarak işaretle"
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#246B75]/20 text-[#246B75] transition hover:bg-[#246B75] hover:text-white disabled:opacity-50 dark:text-[#65B8B0]"
                    >
                      <FaCheck />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => deleteMessage(message._id)}
                    disabled={deletingId === message._id}
                    title="Mesajı sil"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-200 text-red-500 transition hover:bg-red-500 hover:text-white disabled:opacity-50 dark:border-red-500/20 dark:text-red-400"
                  >
                    <FaTrash />
                  </button>

                </div>
              </div>
            ))}

          </div>
        )}

      </div>

      {/* MESAJ DETAY MODALI */}
      {selectedMessage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectedMessage(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#1B2B3D]"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="flex items-center justify-between border-b border-slate-100 p-5 dark:border-white/10 sm:p-6">
              <div>
                <h2 className="text-lg font-extrabold text-[#17324D] dark:text-white">
                  Mesaj Detayı
                </h2>

                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {formatDate(selectedMessage.createdAt)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedMessage(null)}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-500 transition hover:bg-red-50 hover:text-red-500 dark:bg-[#101C2B] dark:text-slate-300"
              >
                <FaTimes />
              </button>
            </div>

            <div className="space-y-5 p-5 sm:p-6">

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                <div className="rounded-xl bg-[#F7F8F5] p-4 dark:bg-[#101C2B]">
                  <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    <FaUser />
                    Gönderen
                  </div>

                  <p className="break-words font-bold text-[#17324D] dark:text-white">
                    {selectedMessage.name}
                  </p>
                </div>

                <div className="rounded-xl bg-[#F7F8F5] p-4 dark:bg-[#101C2B]">
                  <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    <FaPhone />
                    Telefon
                  </div>

                  <p className="break-words font-bold text-[#17324D] dark:text-white">
                    {selectedMessage.telefon}
                  </p>
                </div>

              </div>

              <div className="rounded-xl bg-[#F7F8F5] p-4 dark:bg-[#101C2B]">
                <p className="mb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  E-posta Adresi
                </p>

                <a
                  href={`mailto:${selectedMessage.email}`}
                  className="break-all font-semibold text-[#246B75] hover:underline dark:text-[#65B8B0]"
                >
                  {selectedMessage.email}
                </a>
              </div>

              <div className="rounded-xl bg-[#F7F8F5] p-4 dark:bg-[#101C2B]">
                <p className="mb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  İletişim Tercihi
                </p>

                <p className="font-semibold text-[#17324D] dark:text-white">
                  {selectedMessage.iletisim}
                </p>
              </div>

              <div>
                <h3 className="mb-3 font-bold text-[#17324D] dark:text-white">
                  Mesaj İçeriği
                </h3>

                <div className="whitespace-pre-wrap break-words rounded-xl border border-slate-200 bg-white p-5 text-sm leading-7 text-slate-600 dark:border-white/10 dark:bg-[#101C2B] dark:text-slate-300">
                  {selectedMessage.message}
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">

                <a
                  href={`mailto:${selectedMessage.email}`}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#246B75] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#17324D]"
                >
                  <FaEnvelope />
                  E-posta Gönder
                </a>

                <button
                  type="button"
                  onClick={() => deleteMessage(selectedMessage._id)}
                  disabled={deletingId === selectedMessage._id}
                  className="flex items-center justify-center gap-2 rounded-xl border border-red-200 px-5 py-3 text-sm font-bold text-red-500 transition hover:bg-red-500 hover:text-white disabled:opacity-50 dark:border-red-500/20"
                >
                  <FaTrash />
                  Mesajı Sil
                </button>

              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default AdminMessagesComponent;