import React from 'react';
import { CertificateData } from '../types';
import { Award, Star } from 'lucide-react';

interface CertificateProps {
  data: CertificateData;
  certificateRef: React.RefObject<HTMLDivElement>;
}

// SVG Noise Data URI to replace external texture for better download support
const PAPER_TEXTURE = `data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjAwIDIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZmlsdGVyIGlkPSJub2lzZUZpbHRlciI+PGZlVHVyYnVsZW5jZSB0eXBlPSJmcmFjdGFsTm9pc2UiIGJhc2VGcmVxdWVuY3k9IjAuNjUiIG51bU9jdGF2ZXM9IjMiIHN0aXRjaFRpbGVzPSJzdGl0Y2giLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWx0ZXI9InVybCgjbm9pc2VGaWx0ZXIpIiBvcGFjaXR5PSIwLjE1Ii8+PC9zdmc+`;

export const Certificate: React.FC<CertificateProps> = ({ data, certificateRef }) => {
  return (
    <div className="w-full max-w-[1150px] mx-auto p-4 overflow-x-auto">
      <div
        ref={certificateRef}
        className="print-container relative bg-white text-slate-900 w-[1100px] h-[780px] mx-auto shadow-2xl flex flex-col p-2 box-border"
        style={{
          // Simulating a heavy card stock texture using local SVG to avoid CORS issues
          backgroundImage: `url("${PAPER_TEXTURE}"), linear-gradient(to bottom right, #FFFCF5, #F2E6D8)`,
          backgroundBlendMode: 'multiply'
        }}
      >
        {/* Gold Gradient Border Container */}
        <div className="w-full h-full p-3 bg-gradient-to-br from-[#BF953F] via-[#FCF6BA] to-[#AA771C] shadow-inner">
          <div className="w-full h-full bg-[#FFFCF5] p-1 relative">
             {/* Inner Border Pattern */}
             <div className="w-full h-full border-[3px] border-[#8B6914] flex flex-col relative overflow-hidden">
                
                {/* Background Watermark */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none">
                    <Award size={500} color="#000" />
                </div>

                {/* Corner Decorations */}
                <CornerDecoration position="top-left" />
                <CornerDecoration position="top-right" />
                <CornerDecoration position="bottom-left" />
                <CornerDecoration position="bottom-right" />

                {/* Content Container */}
                <div className="flex-1 flex flex-col items-center justify-between py-12 px-20 z-10">
                    
                    {/* Header */}
                    <div className="text-center w-full mt-4">
                        <div className="font-header text-[#8B6914] tracking-[0.4em] text-sm uppercase mb-4 border-b border-[#BF953F] inline-block pb-2">
                            International Men's Day
                        </div>
                        <h1 className="font-header text-7xl text-slate-900 mb-2 mt-2 drop-shadow-sm tracking-tight">
                            {data.title}
                        </h1>
                        <p className="font-serif-text italic text-xl text-slate-500 mt-6">
                            This honor is affectionately presented to
                        </p>
                    </div>

                    {/* Recipient Name - Fixed visibility issues */}
                    <div className="text-center relative py-4 z-10">
                        <h2 className="font-script text-[6rem] md:text-[7rem] text-slate-900 leading-normal px-8 drop-shadow-md pb-2">
                            {data.recipientName}
                        </h2>
                        {/* Underline flourish */}
                        <div className="w-48 h-[2px] bg-gradient-to-r from-transparent via-[#BF953F] to-transparent mx-auto mt-2"></div>
                    </div>

                    {/* Message Body */}
                    <div className="text-center max-w-4xl mx-auto">
                        <p className="font-serif-text text-[1.6rem] text-slate-800 leading-relaxed font-light">
                            "{data.message}"
                        </p>
                    </div>

                    {/* Footer: Date, Seal, Signatures */}
                    <div className="w-full grid grid-cols-[1fr_auto_1fr] gap-12 items-end mt-8 mb-4">
                        
                        {/* Date Section */}
                        <div className="text-center pb-4">
                            <div className="border-b border-slate-400/50 px-4 pb-1 mb-2 font-body text-xl text-slate-700">
                                {data.date}
                            </div>
                            <p className="font-header text-[10px] text-[#8B6914] uppercase tracking-widest font-bold">Date Presented</p>
                        </div>

                        {/* Gold Seal */}
                        <div className="relative flex items-center justify-center -mb-8 z-20">
                           <div className="w-40 h-40 rounded-full bg-gradient-to-br from-[#C6930A] via-[#FBF5B7] to-[#AA771C] shadow-xl flex items-center justify-center border-2 border-[#70530e]">
                                <div className="w-[92%] h-[92%] rounded-full border border-dashed border-[#8B6914]/60 flex items-center justify-center bg-gradient-to-br from-[#D4AF37] to-[#C5A028] shadow-inner">
                                    <div className="text-center text-[#5e460e] drop-shadow-[0_1px_0_rgba(255,255,255,0.3)] transform -rotate-12">
                                        <div className="flex justify-center mb-1"><Star className="w-6 h-6 fill-[#5e460e] stroke-none" /></div>
                                        <span className="font-header font-bold text-[10px] block uppercase tracking-widest">World's</span>
                                        <span className="font-header font-bold text-xl block uppercase tracking-wider leading-none my-1">Greatest</span>
                                        <span className="font-header font-bold text-[10px] block uppercase tracking-widest">Man</span>
                                    </div>
                                </div>
                           </div>
                           {/* Ribbon tail */}
                           <div className="absolute -bottom-4 text-[#AA771C] drop-shadow-md">
                                <svg width="60" height="40" viewBox="0 0 60 40" fill="currentColor">
                                    <path d="M30 0 L0 40 L30 30 L60 40 L30 0Z" />
                                </svg>
                           </div>
                        </div>

                        {/* Signatures Section */}
                        <div className="flex flex-col gap-3 pb-2">
                            <div className="flex justify-center gap-8 items-end">
                                {data.senderNames.map((name, i) => (
                                    <div key={i} className="flex flex-col items-center min-w-[140px]">
                                         <div className="font-script text-4xl text-slate-900 mb-1 px-2 transform -rotate-3 relative top-1">
                                            {name}
                                         </div>
                                         <div className="w-full h-px bg-slate-400/50"></div>
                                    </div>
                                ))}
                            </div>
                            <p className="font-header text-[10px] text-[#8B6914] uppercase tracking-widest text-center font-bold">
                                Signed with Love & Honor
                            </p>
                        </div>

                    </div>

                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CornerDecoration = ({ position }: { position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' }) => {
    const styles: Record<string, string> = {
        'top-left': 'top-0 left-0 border-t-4 border-l-4 rounded-br-2xl',
        'top-right': 'top-0 right-0 border-t-4 border-r-4 rounded-bl-2xl',
        'bottom-left': 'bottom-0 left-0 border-b-4 border-l-4 rounded-tr-2xl',
        'bottom-right': 'bottom-0 right-0 border-b-4 border-r-4 rounded-tl-2xl',
    };
    
    const innerStyles: Record<string, string> = {
         'top-left': 'top-1 left-1 border-t-2 border-l-2',
         'top-right': 'top-1 right-1 border-t-2 border-r-2',
         'bottom-left': 'bottom-1 left-1 border-b-2 border-l-2',
         'bottom-right': 'bottom-1 right-1 border-b-2 border-r-2',
    }
    
    return (
        <>
            <div className={`absolute w-20 h-20 border-[#BF953F] ${styles[position]}`} />
            <div className={`absolute w-16 h-16 border-[#BF953F] opacity-50 ${innerStyles[position]}`} />
        </>
    );
};
