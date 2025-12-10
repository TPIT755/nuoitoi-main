import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Trash2, ExternalLink, Copy, Check, RefreshCw, AlertCircle } from 'lucide-react';
import { getSharedLinks, deleteSharedLink, clearAllLinks, logoutAdmin, SharedLink } from '../utils/admin';
import { ConfirmModal } from '../components/ConfirmModal';

export const AdminDashboard: React.FC = () => {
  const [links, setLinks] = useState<SharedLink[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    type: 'delete' | 'clearAll' | null;
    linkId?: string;
  }>({ isOpen: false, type: null });
  const navigate = useNavigate();

  useEffect(() => {
    loadLinks();
    const interval = setInterval(loadLinks, 5000);
    return () => clearInterval(interval);
  }, []);

  const loadLinks = () => {
    setIsLoading(true);
    const allLinks = getSharedLinks();
    const sorted = allLinks.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    setLinks(sorted);
    setIsLoading(false);
  };

  const handleLogout = () => {
    logoutAdmin();
    navigate('/hide/admin/login');
  };

  const handleDelete = (id: string) => {
    setConfirmModal({ isOpen: true, type: 'delete', linkId: id });
  };

  const handleClearAll = () => {
    setConfirmModal({ isOpen: true, type: 'clearAll' });
  };

  const handleConfirmDelete = () => {
    if (confirmModal.linkId) {
      deleteSharedLink(confirmModal.linkId);
      loadLinks();
    }
    setConfirmModal({ isOpen: false, type: null });
  };

  const handleConfirmClearAll = () => {
    clearAllLinks();
    loadLinks();
    setConfirmModal({ isOpen: false, type: null });
  };

  const handleCancelModal = () => {
    setConfirmModal({ isOpen: false, type: null });
  };

  const handleCopy = async (link: string, id: string) => {
    try {
      await navigator.clipboard.writeText(link);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (e) {
      console.error('Error copying link', e);
    }
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Vừa xong';
    if (diffMins < 60) return `${diffMins} phút trước`;
    if (diffHours < 24) return `${diffHours} giờ trước`;
    if (diffDays < 7) return `${diffDays} ngày trước`;

    return date.toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-2 sm:p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 mb-4 sm:mb-6">
          <div className="flex flex-col gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1 sm:mb-2">Admin Dashboard</h1>
              <p className="text-sm sm:text-base text-gray-600">Quản lý các link chia sẻ đã được tạo</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
              <button
                onClick={loadLinks}
                disabled={isLoading}
                className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                <RefreshCw size={18} className={isLoading ? 'animate-spin' : ''} />
                Làm mới
              </button>
              <button
                onClick={handleClearAll}
                className="w-full sm:w-auto px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                <Trash2 size={18} />
                Xóa tất cả
              </button>
              <button
                onClick={handleLogout}
                className="w-full sm:w-auto px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                <LogOut size={18} />
                Đăng xuất
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-4 sm:mb-6">
          <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
            <div className="text-xs sm:text-sm text-gray-600 mb-1">Tổng số link</div>
            <div className="text-2xl sm:text-3xl font-bold text-gray-900">{links.length}</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
            <div className="text-xs sm:text-sm text-gray-600 mb-1">Link hôm nay</div>
            <div className="text-2xl sm:text-3xl font-bold text-blue-600">
              {links.filter(link => {
                const linkDate = new Date(link.createdAt);
                const today = new Date();
                return linkDate.toDateString() === today.toDateString();
              }).length}
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
            <div className="text-xs sm:text-sm text-gray-600 mb-1">Link tuần này</div>
            <div className="text-2xl sm:text-3xl font-bold text-purple-600">
              {links.filter(link => {
                const linkDate = new Date(link.createdAt);
                const weekAgo = new Date();
                weekAgo.setDate(weekAgo.getDate() - 7);
                return linkDate >= weekAgo;
              }).length}
            </div>
          </div>
        </div>

        {/* Links Table */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="p-4 sm:p-6 border-b border-gray-200">
            <h2 className="text-lg sm:text-xl font-bold text-gray-900">Danh sách link chia sẻ</h2>
          </div>

          {links.length === 0 ? (
            <div className="p-8 sm:p-12 text-center">
              <AlertCircle className="mx-auto text-gray-400 mb-4" size={40} />
              <p className="text-gray-600 text-base sm:text-lg">Chưa có link nào được tạo</p>
              <p className="text-gray-500 text-xs sm:text-sm mt-2">Các link sẽ xuất hiện ở đây khi người dùng tạo link chia sẻ</p>
            </div>
          ) : (
            <>
              {/* Desktop Table View */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        STT
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Link chia sẻ
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Thời gian tạo
                      </th>
                      <th className="px-6 py-4 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Thao tác
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {links.map((link, index) => (
                      <tr key={link.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {index + 1}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">
                          <div className="flex items-center gap-2 max-w-md">
                            <span className="truncate font-mono text-xs">{link.link}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          <div className="flex flex-col">
                            <span>{formatDate(link.createdAt)}</span>
                            <span className="text-xs text-gray-400">
                              {new Date(link.createdAt).toLocaleString('vi-VN')}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => handleCopy(link.link, link.id)}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                              title="Sao chép link"
                            >
                              {copiedId === link.id ? (
                                <Check size={18} className="text-green-600" />
                              ) : (
                                <Copy size={18} />
                              )}
                            </button>
                            <a
                              href={link.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                              title="Mở link"
                            >
                              <ExternalLink size={18} />
                            </a>
                            <button
                              onClick={() => handleDelete(link.id)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Xóa link"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card View */}
              <div className="md:hidden divide-y divide-gray-200">
                {links.map((link, index) => (
                  <div key={link.id} className="p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs font-medium text-gray-500">#{index + 1}</span>
                          <span className="text-xs text-gray-400">{formatDate(link.createdAt)}</span>
                        </div>
                        <div className="break-all">
                          <span className="font-mono text-xs text-gray-900">{link.link}</span>
                        </div>
                        <div className="text-xs text-gray-400 mt-1">
                          {new Date(link.createdAt).toLocaleString('vi-VN')}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-end gap-2 pt-2 border-t border-gray-100">
                      <button
                        onClick={() => handleCopy(link.link, link.id)}
                        className="flex-1 px-3 py-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm font-medium"
                      >
                        {copiedId === link.id ? (
                          <>
                            <Check size={16} className="text-green-600" />
                            <span>Đã sao chép</span>
                          </>
                        ) : (
                          <>
                            <Copy size={16} />
                            <span>Sao chép</span>
                          </>
                        )}
                      </button>
                      <a
                        href={link.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 px-3 py-2 text-green-600 bg-green-50 hover:bg-green-100 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm font-medium"
                      >
                        <ExternalLink size={16} />
                        <span>Mở</span>
                      </a>
                      <button
                        onClick={() => handleDelete(link.id)}
                        className="flex-1 px-3 py-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm font-medium"
                      >
                        <Trash2 size={16} />
                        <span>Xóa</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Confirm Modal */}
        <ConfirmModal
          isOpen={confirmModal.isOpen}
          title={confirmModal.type === 'clearAll' ? 'Xóa tất cả link' : 'Xóa link'}
          message={
            confirmModal.type === 'clearAll'
              ? 'Bạn có chắc chắn muốn xóa TẤT CẢ các link? Hành động này không thể hoàn tác!'
              : 'Bạn có chắc chắn muốn xóa link này?'
          }
          confirmText="Xác nhận"
          cancelText="Hủy"
          onConfirm={confirmModal.type === 'clearAll' ? handleConfirmClearAll : handleConfirmDelete}
          onCancel={handleCancelModal}
          variant={confirmModal.type === 'clearAll' ? 'danger' : 'warning'}
        />
      </div>
    </div>
  );
};

