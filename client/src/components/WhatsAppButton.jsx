import React, { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton({
  phoneNumber = '908503088899',
  defaultMessage = 'Merhaba Ütopya Sigorta, web sitenizden ulaşıyorum. Sigorta teklifleri ve poliçe danışmanlığı hakkında bilgi alabilir miyim?',
}) {
  const [whatsappUrl, setWhatsappUrl] = useState('');

  useEffect(() => {
    const encodedMsg = encodeURIComponent(defaultMessage);
    const isDesktop =
      typeof window !== 'undefined' &&
      !/Android|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i.test(navigator.userAgent) &&
      window.innerWidth >= 1024;

    if (isDesktop) {
      setWhatsappUrl(`https://web.whatsapp.com/send?phone=${phoneNumber}&text=${encodedMsg}`);
    } else {
      setWhatsappUrl(`https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodedMsg}`);
    }
  }, [phoneNumber, defaultMessage]);

  const handleClick = (e) => {
    // Re-evaluate on click in case screen size changed or resized
    const encodedMsg = encodeURIComponent(defaultMessage);
    const isDesktop =
      !/Android|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i.test(navigator.userAgent) &&
      window.innerWidth >= 1024;

    const targetUrl = isDesktop
      ? `https://web.whatsapp.com/send?phone=${phoneNumber}&text=${encodedMsg}`
      : `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodedMsg}`;

    window.open(targetUrl, '_blank', 'noopener,noreferrer');
    e.preventDefault();
  };

  return (
    <a
      href={whatsappUrl || `https://wa.me/${phoneNumber}`}
      onClick={handleClick}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp üzerinden acentemize yazın"
      className="fixed bottom-5 left-5 z-40 group flex items-center gap-2.5 bg-[#25D366] text-white p-3.5 sm:px-4 sm:py-3 rounded-full shadow-[0_8px_24px_-4px_rgba(37,211,102,0.45)] hover:bg-[#20BD5A] hover:shadow-[0_12px_28px_-4px_rgba(37,211,102,0.6)] active:scale-95 transition-all duration-300 cursor-pointer"
    >
      <div className="relative flex items-center justify-center">
        {/* SVG official WhatsApp speech bubble shape for authentic feel */}
        <svg
          viewBox="0 0 24 24"
          width="24"
          height="24"
          stroke="currentColor"
          strokeWidth="0"
          fill="currentColor"
          className="w-6 h-6 shrink-0"
        >
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.275.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.099.824zm-3.392-10.416c-5.523 0-10 4.477-10 10 0 1.76.459 3.413 1.261 4.856l-1.341 4.896 5.01-1.314c1.399.764 2.999 1.202 4.698 1.202 5.522 0 10-4.477 10-10s-4.478-10-10-10zm0 18.286c-1.508 0-2.977-.406-4.254-1.173l-.305-.182-3.161.829.843-3.08-.2-.317c-.845-1.343-1.291-2.909-1.291-4.521 0-4.57 3.717-8.286 8.286-8.286 4.569 0 8.286 3.715 8.286 8.286 0 4.57-3.717 8.286-8.286 8.286z" />
        </svg>
        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-white rounded-full animate-ping opacity-75" />
      </div>

      <div className="hidden sm:flex flex-col text-left leading-none pr-1">
        <span className="text-[10px] font-medium text-white/90">Hemen Yazın</span>
        <span className="text-xs font-bold tracking-wide">WhatsApp Danışmanı</span>
      </div>
    </a>
  );
}
