import React from 'react';
import { ShieldCheck, Calculator, Stethoscope, Award } from 'lucide-react';

export default function ServiceIllustrations() {
  return (
    <div className="grid grid-cols-2 gap-6 md:grid-cols-4 w-full max-w-2xl">
      {/* BES */}
      <div className="flex flex-col items-center gap-3 py-8 rounded-xl bg-[#FFFFFF] backdrop-blur-sm border border-[#E5E7EB] shadow-sm hover:bg-[#F8FAFC] transition-colors">
        <ShieldCheck className="w-8 h-8 text-[#00A8B5]" />
        <span className="text-sm font-medium text-[#0B1F41]">BES Planları</span>
      </div>

      {/* Hayat */}
      <div className="flex flex-col items-center gap-3 py-8 rounded-xl bg-[#FFFFFF] backdrop-blur-sm border border-[#E5E7EB] shadow-sm hover:bg-[#F8FAFC] transition-colors">
        <Calculator className="w-8 h-8 text-[#FF5A36]" />
        <span className="text-sm font-medium text-[#0B1F41]">Hayat Sigortası</span>
      </div>

      {/* Sağlık */}
      <div className="flex flex-col items-center gap-3 py-8 rounded-xl bg-[#FFFFFF] backdrop-blur-sm border border-[#E5E7EB] shadow-sm hover:bg-[#F8FAFC] transition-colors">
        <Stethoscope className="w-8 h-8 text-[#00A8B5]" />
        <span className="text-sm font-medium text-[#0B1F41]">Sağlık Çözümleri</span>
      </div>

      {/* Kasko */}
      <div className="flex flex-col items-center gap-3 py-8 rounded-xl bg-[#FFFFFF] backdrop-blur-sm border border-[#E5E7EB] shadow-sm hover:bg-[#F8FAFC] transition-colors">
        <Award className="w-8 h-8 text-[#FF5A36]" />
        <span className="text-sm font-medium text-[#0B1F41]">Kasko &amp; Trafik</span>
      </div>
    </div>
  );
}