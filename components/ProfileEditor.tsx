import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { Share2, Eye, Link as LinkIcon, Wand2, Check } from 'lucide-react';
import { BankInfo, UserProfile } from '../types';
import { THEME_CHOICES } from '../theme';

interface ProfileEditorProps {
  formData: UserProfile;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onBanksChange: (banks: { bankName: string; bankCode: string; bankAccount: string }[]) => void;
  onGenerate: () => void;
  shareLink: string;
  isCopied: boolean;
  onCopy: () => void;
  onPreview: () => void;
}

interface BankOption {
  name: string;
  shortName: string;
  code: string;
}

type CombinedBank = Partial<BankInfo> & Partial<BankOption>;

const StyledWrapper = styled.div`
  .btn {
    width: 100%;
    height: 2.9em;
    margin: 0.5em 0;
    background: black;
    color: white;
    border: none;
    border-radius: 0.75em;
    font-size: 20px;
    font-weight: bold;
    cursor: pointer;
    position: relative;
    z-index: 1;
    overflow: hidden;
  }

  button:hover {
    color: black;
  }

  button:after {
    content: "";
    background: white;
    position: absolute;
    z-index: -1;
    left: -20%;
    right: -20%;
    top: 0;
    bottom: 0;
    transform: skewX(-45deg) scale(0, 1);
    transition: all 0.5s;
  }

  button:hover:after {
    transform: skewX(-45deg) scale(1, 1);
    -webkit-transition: all 0.5s;
    transition: all 0.5s;
  }
`;

export const ProfileEditor: React.FC<ProfileEditorProps> = ({
  formData,
  onChange,
  onBanksChange,
  onGenerate,
  shareLink,
  isCopied,
  onCopy,
  onPreview
}) => {
  const [banks, setBanks] = useState<BankOption[]>([]);
  const [isLoadingBanks, setIsLoadingBanks] = useState(false);
  const [bankError, setBankError] = useState('');
  const [openDropdown, setOpenDropdown] = useState<number | null>(null);

  useEffect(() => {
    const fetchBanks = async () => {
      try {
        setIsLoadingBanks(true);
        const res = await fetch('https://api.vietqr.io/v2/banks');
        const json = await res.json();
        if (json?.code === '00' && Array.isArray(json.data)) {
          const mapped = json.data.map((item: any) => ({
            name: item.name,
            shortName: item.shortName || item.short_name || item.name,
            code: item.code
          })) as BankOption[];
          const sorted = mapped.sort((a, b) => a.shortName.localeCompare(b.shortName));
          setBanks(sorted);
          setBankError('');
        } else {
          setBankError('Không lấy được danh sách ngân hàng VietQR.');
        }
      } catch (err) {
        console.error('Error fetching banks', err);
        setBankError('Lỗi tải danh sách ngân hàng.');
      } finally {
        setIsLoadingBanks(false);
      }
    };

    fetchBanks();
  }, []);

  const updateBank = (index: number, updater: (bank: CombinedBank) => CombinedBank) => {
    const next = [...(formData.banks || [])];
    const current: CombinedBank = next[index] || { bankName: '', bankCode: '', bankAccount: '' };
    const updated = updater(current);
    next[index] = {
      bankName: updated.shortName || updated.name || updated.bankName || current.bankName,
      bankCode: updated.code || updated.bankCode || current.bankCode,
      bankAccount: updated.bankAccount || current.bankAccount,
    };
    onBanksChange(next);
  };

  const handleBankSelect = (index: number) => (e: React.ChangeEvent<HTMLSelectElement>) => {
    const code = e.target.value;
    const selected = banks.find(b => b.code === code);
    if (selected) {
      updateBank(index, () => ({ ...selected }));
    } else {
      updateBank(index, () => ({ name: '', shortName: '', code: '' }));
    }
  };

  const handleAccountChange = (index: number) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    updateBank(index, (bank) => ({ ...bank, bankAccount: value }));
  };

  const addBank = () => {
    if ((formData.banks || []).length >= 3) return;
    onBanksChange([...(formData.banks || []), { bankName: '', bankCode: '', bankAccount: '' }]);
  };

  const removeBank = (index: number) => {
    const current = formData.banks || [];
    if (current.length <= 1) return; // luôn giữ ít nhất 1 ngân hàng
    const next = current.filter((_, i) => i !== index);
    onBanksChange(next);
  };

  const toggleDropdown = (index: number) => {
    setOpenDropdown(prev => (prev === index ? null : index));
  };

  const handleBankChoice = (index: number, code: string) => {
    const selected = banks.find(b => b.code === code);
    if (selected) {
      updateBank(index, () => ({ ...selected }));
    } else {
      updateBank(index, () => ({ name: '', shortName: '', code: '' }));
    }
    setOpenDropdown(null);
  };

  const isDarkTheme = formData.theme === 'midnight';

  return (
    <>
      <h2 
        className="text-2xl font-hand font-bold mb-4 flex items-center gap-2"
        style={{ color: isDarkTheme ? 'rgba(255, 255, 255, 0.9)' : '#1f2937' }}
      >
        <Wand2 className="text-primary" /> Thiết kế trang
      </h2>
      <p 
        className="text-sm mb-6"
        style={{ color: isDarkTheme ? 'rgba(255, 255, 255, 0.7)' : '#4b5563' }}
      >
        Nhập thông tin bên dưới, trang sẽ tự cập nhật.
      </p>

      <div className="space-y-2">
        <label 
          className="text-xs font-bold uppercase"
          style={{ color: isDarkTheme ? 'rgba(255, 255, 255, 0.8)' : '#6b7280' }}
        >
          Chọn giao diện
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {THEME_CHOICES.map(theme => (
            <label
              key={theme.key}
              className={`relative block rounded-xl border p-3 cursor-pointer transition shadow-sm ${
                formData.theme === theme.key
                  ? 'border-gray-900 ring-2 ring-gray-900/10'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              style={{ background: theme.cardTint }}
            >
              <input
                type="radio"
                name="theme"
                value={theme.key}
                checked={formData.theme === theme.key}
                onChange={onChange}
                className="sr-only"
              />
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div 
                    className="text-sm font-semibold flex items-center gap-2"
                    style={{ color: isDarkTheme ? 'rgba(255, 255, 255, 0.9)' : '#111827' }}
                  >
                    <span
                      className="inline-block w-2.5 h-2.5 rounded-full"
                      style={{ background: theme.accent }}
                    ></span>
                    {theme.label}
                  </div>
                  <p 
                    className="text-[11px] mt-1 leading-snug"
                    style={{ color: isDarkTheme ? 'rgba(255, 255, 255, 0.6)' : '#4b5563' }}
                  >
                    {theme.description}
                  </p>
                </div>
                <div
                  className="h-10 w-14 rounded-lg border border-white/30 overflow-hidden"
                  style={{
                    background: `linear-gradient(120deg, ${theme.heroGradient[0]}, ${theme.heroGradient[1]})`,
                  }}
                ></div>
              </div>
            </label>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="space-y-1">
          <label 
            className="text-xs font-bold uppercase"
            style={{ color: isDarkTheme ? 'rgba(255, 255, 255, 0.8)' : '#6b7280' }}
          >
            Tên của bạn
          </label>
          <input 
            type="text" name="name" value={formData.name} onChange={onChange}
            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
            placeholder="Ví dụ: Nguyễn Văn A"
          />
        </div>

         <div className="space-y-1">
          <label 
            className="text-xs font-bold uppercase"
            style={{ color: isDarkTheme ? 'rgba(255, 255, 255, 0.8)' : '#6b7280' }}
          >
            Câu Slogan "Than nghèo"
          </label>
          <input 
            type="text" name="slogan" value={formData.slogan} onChange={onChange}
            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
            placeholder="Một câu quote hài hước..."
          />
        </div>

        <div className="space-y-1">
          <label 
            className="text-xs font-bold uppercase"
            style={{ color: isDarkTheme ? 'rgba(255, 255, 255, 0.8)' : '#6b7280' }}
          >
            Avatar URL
          </label>
          <input 
            type="text" name="avatarUrl" value={formData.avatarUrl} onChange={onChange}
            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
            placeholder="Link ảnh đại diện"
          />
          <p 
            className="text-[11px]"
            style={{ color: isDarkTheme ? 'rgba(255, 255, 255, 0.6)' : '#6b7280' }}
          >
            Up ảnh lấy link tại{' '}
            <a
              href="https://postimages.org/vi/"
              target="_blank"
              rel="noreferrer"
              className="text-primary font-semibold underline"
            >
              postimages.org
            </a>
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label 
              className="text-xs font-bold uppercase"
              style={{ color: isDarkTheme ? 'rgba(255, 255, 255, 0.8)' : '#6b7280' }}
            >
              Ngân Hàng
            </label>
            <button
              type="button"
              onClick={addBank}
              disabled={(formData.banks || []).length >= 3}
              className="text-xs px-3 py-1 rounded-lg bg-gray-900 text-white hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed transition"
            >
              Thêm ngân hàng
            </button>
          </div>

          {(formData.banks || []).map((b, idx) => (
            <div key={idx} className="rounded-xl border border-gray-200 p-3 bg-white/60 space-y-2">
              <div className="flex items-center justify-between">
                <div 
                  className="text-[11px] font-semibold"
                  style={{ color: isDarkTheme ? 'rgba(255, 255, 255, 0.7)' : '#4b5563' }}
                >
                  Ngân hàng #{idx + 1}
                </div>
                <button
                  type="button"
                  onClick={() => removeBank(idx)}
                  disabled={(formData.banks || []).length <= 1}
                  className="text-[11px] px-2 py-1 rounded-md bg-red-100 text-red-600 hover:bg-red-200 disabled:opacity-40 disabled:cursor-not-allowed transition"
                >
                  Xóa
                </button>
              </div>
              <div className="space-y-1 relative">
                <label 
                  className="text-[11px] font-bold uppercase"
                  style={{ color: isDarkTheme ? 'rgba(255, 255, 255, 0.8)' : '#6b7280' }}
                >
                  Chọn ngân hàng
                </label>
                <button
                  type="button"
                  onClick={() => toggleDropdown(idx)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition bg-white text-left flex items-center justify-between"
                >
                  <span>{b.bankCode ? (banks.find(bank => bank.code === b.bankCode)?.shortName || b.bankName || 'Chọn ngân hàng') : 'Chọn ngân hàng'}</span>
                  <span className="text-gray-400 text-xs">▼</span>
                </button>
                {openDropdown === idx && (
                  <div className="absolute z-30 mt-1 left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-lg max-h-56 overflow-y-auto">
                    {banks.map((bank) => (
                      <button
                        type="button"
                        key={bank.code}
                        onClick={() => handleBankChoice(idx, bank.code)}
                        className="w-full text-left px-3 py-2 hover:bg-gray-100 text-sm"
                      >
                        {bank.shortName}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <label 
                  className="text-[11px] font-bold uppercase"
                  style={{ color: isDarkTheme ? 'rgba(255, 255, 255, 0.8)' : '#6b7280' }}
                >
                  Số Tài Khoản <span 
                    className="text-[10px] font-normal"
                    style={{ color: isDarkTheme ? 'rgba(255, 255, 255, 0.5)' : '#9ca3af' }}
                  >
                    (QR chính của trang)
                  </span>
                </label>
                <input 
                  type="text" 
                  value={b.bankAccount} 
                  onChange={handleAccountChange(idx)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
                  placeholder="1234..."
                />
              </div>
            </div>
          ))}

          {isLoadingBanks && <p className="text-[10px] text-blue-500">Đang tải danh sách ngân hàng...</p>}
          {bankError && <p className="text-[10px] text-red-500">{bankError}</p>}
        </div>

        {/* Ví điện tử ẩn theo yêu cầu */}

        <div className="space-y-2">
          <label 
            className="text-xs font-bold uppercase"
            style={{ color: isDarkTheme ? 'rgba(255, 255, 255, 0.8)' : '#6b7280' }}
          >
            Mã QR (đây sẽ là mã qr của trang)
          </label>
          <div className="flex items-center gap-3 p-3 rounded-xl border border-gray-200 bg-white/70">
            <div className="w-20 h-20 bg-gray-50 border border-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
              <img 
                src={formData.qrCodeUrl} 
                alt="QR Code Preview" 
                className="w-full h-full object-contain"
                onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/120x120?text=QR'; }}
              />
            </div>
            <div 
              className="text-[11px] leading-relaxed"
              style={{ color: isDarkTheme ? 'rgba(255, 255, 255, 0.7)' : '#4b5563' }}
            >
              <p>Mã QR tự sinh từ Số tài khoản + Ngân hàng.</p>
              {formData.bankAccount && formData.bankCode ? (
                <p className="font-semibold text-primary mt-1">Đã tạo cho STK: {formData.bankAccount}</p>
              ) : (
                <p 
                  className="italic mt-1"
                  style={{ color: isDarkTheme ? 'rgba(255, 255, 255, 0.5)' : '#9ca3af' }}
                >
                  Nhập đủ thông tin để tạo mã.
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-200/50">
           <StyledWrapper>
             <button
               type="button"
               onClick={onGenerate}
               className="btn flex items-center justify-center gap-2"
             >
               <LinkIcon size={18} /> Tạo Link Chia Sẻ
             </button>
           </StyledWrapper>

           {shareLink && (
               <div className="bg-white/50 p-3 rounded-xl border border-white">
                  <p 
                    className="text-xs font-bold mb-1"
                    style={{ color: isDarkTheme ? 'rgba(255, 255, 255, 0.8)' : '#6b7280' }}
                  >
                    Link của bạn:
                  </p>
                  <div className="flex gap-2">
                      <input 
                          readOnly 
                          value={shareLink} 
                          className="bg-white w-full text-xs p-2 rounded border border-gray-200 text-gray-600"
                      />
                      <button 
                          onClick={onCopy}
                          className={`p-2 rounded text-white transition-colors ${isCopied ? 'bg-green-500' : 'bg-gray-800'}`}
                      >
                          {isCopied ? <Check size={16} /> : <Share2 size={16} />}
                      </button>
                       <button 
                          onClick={onPreview}
                          className="p-2 bg-blue-500 rounded text-white hover:bg-blue-600 transition-colors"
                          title="Xem trang thực tế"
                      >
                          <Eye size={16} />
                      </button>
                  </div>
               </div>
           )}
        </div>
      </div>
    </>
  );
};