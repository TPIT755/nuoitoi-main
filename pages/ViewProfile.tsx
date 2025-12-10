import React, { useState } from 'react';
import { UserProfile } from '../types';
import { Toast } from '../components/Toast';
import { BankInfo } from '../types';
import { THEME_CONFIG } from '../theme';
import {
  Sparkles,
  ShieldCheck,
  Coins,
  Smartphone,
  AlarmClock,
  Eye,
  Receipt,
  Clapperboard,
  Headphones,
  MessageSquare,
  CircleCheck,
  CircleX,
  LineChart,
  Scale,
  CreditCard,
  Copy,
  Pencil,
  HelpCircleIcon,
  AwardIcon,
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface ViewProfileProps {
  data: UserProfile;
  isPreview?: boolean;
}

export const ViewProfile: React.FC<ViewProfileProps> = ({ data, isPreview = false }) => {
  const [toastMsg, setToastMsg] = useState('');
  const [showToast, setShowToast] = useState(false);
  const theme = THEME_CONFIG[data.theme] || THEME_CONFIG.sunset;

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setToastMsg(`Đã copy ${label}: ${text}`);
      setShowToast(true);
    });
  };

  const banks: BankInfo[] = (data.banks && data.banks.length > 0)
    ? data.banks.slice(0, 3)
    : [{
        bankName: data.bankName,
        bankCode: data.bankCode,
        bankAccount: data.bankAccount,
      }];

  const bankGridCols = banks.length === 1
    ? 'grid-cols-1'
    : banks.length === 2
      ? 'grid-cols-1 sm:grid-cols-2'
      : 'grid-cols-1 sm:grid-cols-3';

  return (
    <div className="w-full max-w-2xl mx-auto glass-panel rounded-[24px] overflow-hidden relative shadow-2xl animate-fade-in-up">
      {/* Edit Button if viewing own profile context or just accessible */}
      {!isPreview && (
        <Link to="/" className="absolute top-4 right-4 bg-white/40 hover:bg-white/80 p-2 rounded-full transition-colors z-10 text-white" title="Tạo trang của bạn">
           <Pencil size={20} />
        </Link>
      )}

      {/* Header */}
      <div
        className="p-8 text-center text-white"
        style={{ background: `linear-gradient(90deg, ${theme.heroGradient[0]}, ${theme.heroGradient[1]})` }}
      >
        <div className="relative inline-block">
          <img 
            src={data.avatarUrl} 
            alt="Avatar" 
            className="w-28 h-28 rounded-full border-4 border-white/80 bg-white object-cover mx-auto mb-4 shadow-lg"
            onError={(e) => { (e.target as HTMLImageElement).src = 'https://api.dicebear.com/7.x/fun-emoji/svg?seed=Fallback'; }}
          />
        </div>
        <h1 className="font-hand text-4xl md:text-5xl mb-2 drop-shadow-md">
          NUÔI {data.name.toUpperCase()} ĐI! 🥺
        </h1>
        <p className="text-lg italic opacity-90 font-medium">
          {data.slogan}
        </p>
      </div>

      <div className="p-6 md:p-8 space-y-8">
        
        {/* Why Feed Me */}
        <section>
          <SectionTitle
            icon={<HelpCircleIcon size={20} />}
            text="Tại Sao Nên Nuôi Tôi"
            accent={theme.accent}
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FeatureBox accent={theme.accent} icon={<Sparkles size={32} />} title="Sao Kê Realtime" desc="Cập nhật từng giây! Nhanh hơn cả tốc độ bạn chuyển tiền." />
            <FeatureBox accent={theme.accent} icon={<ShieldCheck size={32} />} title="Minh Bạch 300%" desc="Hơn cả 100%. Báo cáo cả việc mua ly trà sữa full topping." />
            <FeatureBox accent={theme.accent} icon={<Coins size={32} />} title="Chi Tiêu Hợp Lý" desc="Không mua xe hơi, nhà cửa. Chỉ ăn cơm với mì tôm thôi." />
            <FeatureBox accent={theme.accent} icon={<Smartphone size={32} />} title="App Tracking" desc="Theo dõi 24/7 tôi ăn gì, ở đâu như 'Big Brother'." />
          </div>
        </section>

        {/* Golden Commitment */}
        <section>
          <SectionTitle
            icon={<AwardIcon size={20} />}
            text="Cam Kết Vàng"
            accent={theme.accent}
          />
          <div className="bg-white/50 rounded-2xl p-6 shadow-sm">
            <ListItem icon={<AlarmClock />} text="Sao kê mỗi ngày: Cập nhật lúc 6h sáng, đều như vắt chanh!" />
            <ListItem icon={<Eye />} text="Không giấu giếm: Từ tô phở 50k đến hộp sữa chua 8k." />
            <ListItem icon={<Receipt />} text="Full hóa đơn: Chụp bill, quét mã vạch, lưu biên lai đầy đủ." />
            <ListItem icon={<Clapperboard />} text="Video unboxing: Mở từng gói mì tôm live trên Facebook." />
            <ListItem icon={<Headphones />} text="Hotline 24/7: Gọi hỏi tôi ăn gì bất cứ lúc nào, kể cả 3h sáng!" />
            <ListItem icon={<MessageSquare />} text="Không Block: Hỏi khó đến mấy cũng trả lời, không đã xem rồi im lặng!" />
          </div>
        </section>

        {/* Comparison */}
        <section>
          <SectionTitle
            icon={<Scale size={20} />}
            text="So Sánh Nè"
            accent={theme.accent}
          />
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 bg-red-500/10 border border-red-500/20 rounded-xl p-5">
              <h3 className="text-center font-bold text-red-700 uppercase mb-4">Người Khác</h3>
              <ul className="space-y-2 text-sm text-gray-900">
                <li className="flex gap-2"><CircleX className="text-red-500 w-4 h-4 mt-0.5 flex-shrink-0"/> Sao kê sau 3 năm</li>
                <li className="flex gap-2"><CircleX className="text-red-500 w-4 h-4 mt-0.5 flex-shrink-0"/> File Excel blur mờ như ảnh ma</li>
                <li className="flex gap-2"><CircleX className="text-red-500 w-4 h-4 mt-0.5 flex-shrink-0"/> Số liệu "làm tròn" theo kiểu 1+1 = 3</li>
                <li className="flex gap-2"><CircleX className="text-red-500 w-4 h-4 mt-0.5 flex-shrink-0"/> Block người hỏi nhanh như chớp</li>
              </ul>
            </div>
            <div className="flex-1 bg-green-500/10 border border-green-500/20 rounded-xl p-5">
              <h3 className="text-center font-bold text-green-700 uppercase mb-4">Nuôi Tôi</h3>
              <ul className="space-y-2 text-sm text-gray-900">
                <li className="flex gap-2"><CircleCheck className="text-green-600 w-4 h-4 mt-0.5 flex-shrink-0"/> Sao kê TRƯỚC khi tiêu</li>
                <li className="flex gap-2"><CircleCheck className="text-green-600 w-4 h-4 mt-0.5 flex-shrink-0"/> File Excel 4K Ultra HD</li>
                <li className="flex gap-2"><CircleCheck className="text-green-600 w-4 h-4 mt-0.5 flex-shrink-0"/> Số liệu chính xác đến từng đồng</li>
                <li className="flex gap-2"><CircleCheck className="text-green-600 w-4 h-4 mt-0.5 flex-shrink-0"/> Rep inbox nhanh hơn nyc trở mặt</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Spending Plan */}
        <section>
          <SectionTitle
            icon={<LineChart size={20} />}
            text="Tiền Bay Đi Đâu?"
            accent={theme.accent}
          />
          <div className="bg-white/50 rounded-2xl p-4 sm:p-6 shadow-sm space-y-4">
            <ProgressBar label="Ăn uống (Cơm, mì tôm, trứng, rau. KHÔNG có tôm hùm!)" percent={40} color="bg-[#FF6B6B]" />
            <ProgressBar label="Điện nước Internet (Để sao kê cho anh chị kiểm tra)" percent={20} color="bg-[#4ECDC4]" />
            <ProgressBar label="Thuê nhà (Phòng trọ 15m², không phải penthouse)" percent={15} color="bg-[#ffeaa7]" />
            <ProgressBar label="Y tế (Thuốc cảm, vitamin C, khẩu trang)" percent={10} color="bg-[#74b9ff]" />
            <ProgressBar label="Học tập (Sách, khóa học online để sao kê tốt hơn)" percent={10} color="bg-[#a29bfe]" />
            <ProgressBar label="Giải trí (Netflix? Không! Chỉ Youtube miễn phí thôi!)" percent={5} color="bg-[#fd79a8]" />
            <p className="text-center text-xs text-gray-500 mt-4">Biểu đồ cập nhật hàng tuần (hứa danh dự) !</p>
          </div>
        </section>

        {/* CTA */}
        <div
          className="rounded-2xl p-6 sm:p-8 text-center text-white shadow-xl transform transition hover:scale-[1.01]"
          style={{ background: `linear-gradient(135deg, ${theme.ctaGradient[0]}, ${theme.ctaGradient[1]})` }}
        >
          <h2 className="font-hand text-3xl sm:text-4xl mb-2 flex items-center justify-center gap-2">
            <CreditCard size={28} />
            DONATE NGAY ĐI!
          </h2>
          <p className="text-xs sm:text-sm opacity-90 mb-6">(Nếu bạn đã cười khi đọc những dòng trên)</p>
          
          <div className="bg-white p-3 rounded-xl inline-block mb-4 shadow-inner">
            <img 
              src={data.qrCodeUrl} 
              alt="QR Code" 
              className="w-32 h-32 sm:w-40 sm:h-40 object-contain"
              onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/150x150?text=No+QR'; }}
            />
          </div>
          <p className="text-[11px] sm:text-xs font-bold mb-6 animate-pulse">⚡ Chúc bạn một ngày tốt lành ⚡</p>

          <div className={`grid ${bankGridCols} gap-3`}>
            {banks.map((bank, idx) => (
              <div key={`${bank.bankCode}-${idx}`}>
                <BankCard
                  accent={theme.accent}
                  icon={<CreditCard size={20} />}
                  name={bank.bankName}
                  number={bank.bankAccount}
                  onClick={() => copyToClipboard(bank.bankAccount, bank.bankName)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 pt-6 border-t border-gray-200/40 text-center">
            <p 
              className="text-[11px] md:text-xs font-medium italic"
              style={{ 
                color: data.theme === 'midnight' ? 'rgba(255, 255, 255, 0.7)' : 'rgba(75, 85, 99, 0.9)'
              }}
            >
                ⚠️ DISCLAIMER: Đây là trang web mang tính chất HÀI HƯỚC Mọi nội dung đều mang tính giải trí, không nhằm mục đích xúc phạm hay chỉ trích bất kỳ cá nhân/tổ chức nào.
            </p>
        </div>

      </div>

      <Toast 
        message={toastMsg} 
        isVisible={showToast} 
        onClose={() => setShowToast(false)} 
      />
    </div>
  );
};

/* Helper Components */
const SectionTitle = ({ icon, text, accent }: { icon: React.ReactNode; text: string; accent: string }) => (
  <div className="text-center mb-6">
    <h2
      className="font-extrabold text-xl uppercase tracking-wider inline-flex items-center gap-2 relative pb-2"
      style={{ color: accent }}
    >
      <span className="flex items-center" style={{ color: accent }}>
        {icon}
      </span>
      {text}
    </h2>
    <div className="w-12 h-1 rounded-full mx-auto" style={{ backgroundColor: accent }} />
  </div>
);

const FeatureBox = ({ icon, title, desc, accent }: { icon: React.ReactNode, title: string, desc: string, accent: string }) => (
  <div className="bg-white/60 p-5 rounded-2xl text-center hover:-translate-y-1 transition-transform duration-300 shadow-sm border border-white/40">
    <div className="flex justify-center mb-3" style={{ color: accent }}>{icon}</div>
    <h3 className="font-bold text-gray-800 mb-2">{title}</h3>
    <p className="text-sm text-gray-600 leading-snug">{desc}</p>
  </div>
);

const ListItem = ({ icon, text }: { icon: React.ReactNode, text: string }) => (
  <div className="flex items-start gap-3 mb-3 text-sm md:text-base text-gray-700">
    <span className="text-yellow-500 mt-1 flex-shrink-0">{icon}</span>
    <span>{text.split(':').map((part, i) => i === 0 ? <strong key={i}>{part}:</strong> : part)}</span>
  </div>
);

const ProgressBar = ({ label, percent, color }: { label: string, percent: number, color: string }) => (
  <div className="space-y-1">
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-xs sm:text-sm font-bold text-gray-700">
      <span className="leading-snug">{label}</span>
      <span className="text-gray-800">{percent}%</span>
    </div>
    <div className="h-2.5 sm:h-3 bg-gray-200/50 rounded-full overflow-hidden">
      <div className={`h-full rounded-full ${color}`} style={{ width: `${percent}%` }}></div>
    </div>
  </div>
);

const BankCard = ({ icon, name, number, onClick, accent }: { icon: React.ReactNode, name: string, number: string, onClick: () => void, accent: string }) => (
  <button 
    onClick={onClick}
    className="w-full bg-white text-gray-800 p-3 sm:p-4 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4 hover:bg-gray-50 transition-colors shadow-lg shadow-black/5 group"
  >
    <div className="flex items-center gap-3 font-bold text-base sm:text-lg min-w-0">
      <span style={{ color: accent }}>{icon}</span>
      <span>{name}</span>
    </div>
    <div className="w-full sm:flex-1 min-w-0 flex sm:justify-end">
      <div className="font-mono bg-gray-100 px-3 py-1 rounded text-sm sm:text-base flex items-center gap-2 group-active:scale-95 transition-transform text-left sm:text-right leading-tight break-all max-w-full sm:max-w-none">
        <span className="block flex-1">{number}</span>
        <Copy size={14} className="opacity-50 flex-shrink-0" />
      </div>
    </div>
  </button>
);