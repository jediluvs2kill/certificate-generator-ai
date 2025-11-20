import React, { useState, useRef } from 'react';
import { Certificate } from './components/Certificate';
import { CertificateData } from './types';
import { generateCertificateMessage } from './services/geminiService';
import { Printer, RefreshCw, Heart, Download, Award } from 'lucide-react';

const INITIAL_DATA: CertificateData = {
  recipientName: "Mr. Naren Kumar",
  senderNames: ["Shubham Kumar", "Shreasth Kumar"],
  title: "Certificate of Honor",
  message: "For being an extraordinary father, a pillar of strength, and a truly great man. Your wisdom and love inspire us every day. Happy Men's Day!",
  date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
};

export default function App() {
  const [data, setData] = useState<CertificateData>(INITIAL_DATA);
  const [loading, setLoading] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const certificateRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = async () => {
    if (!certificateRef.current) return;
    setDownloading(true);
    
    try {
      // We assume html2canvas is loaded via script tag in index.html
      const html2canvas = (window as any).html2canvas;
      
      if (!html2canvas) {
         console.error("html2canvas library not loaded");
         alert("Download functionality is currently unavailable. Please try Printing to PDF.");
         setDownloading(false);
         return;
      }

      const canvas = await html2canvas(certificateRef.current, {
        scale: 2, // Higher quality
        useCORS: true,
        backgroundColor: null,
      });

      const image = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = image;
      link.download = `Certificate - ${data.recipientName}.png`;
      link.click();
    } catch (error) {
      console.error("Download failed:", error);
      alert("Could not generate the image. Please try printing to PDF.");
    } finally {
      setDownloading(false);
    }
  };

  const handleGenerateMessage = async () => {
    setLoading(true);
    try {
        const newMessage = await generateCertificateMessage(
            data.recipientName, 
            data.senderNames, 
            'proud'
        );
        setData(prev => ({ ...prev, message: newMessage }));
    } catch (e) {
        console.error(e);
        alert("Unable to generate a new message right now. Please try again.");
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center pb-12 bg-slate-900 relative font-body">
      
      {/* Background Accents */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-amber-500/10 blur-[100px] rounded-full"></div>
        <div className="absolute top-[20%] -right-[10%] w-[40%] h-[60%] bg-blue-600/10 blur-[120px] rounded-full"></div>
      </div>

      {/* Nav / Header (No Print) */}
      <header className="no-print w-full p-6 flex flex-col md:flex-row justify-between items-center z-10 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 mb-8 sticky top-0">
        <div className="flex items-center gap-3 mb-4 md:mb-0">
            <div className="bg-gradient-to-br from-amber-400 to-amber-600 p-2 rounded-lg text-slate-900 shadow-lg shadow-amber-900/20">
                <Award size={24} className="text-white" />
            </div>
            <div>
                <h1 className="font-header text-2xl text-slate-100 tracking-wide">HonorGenerator</h1>
                <p className="text-xs text-slate-400 uppercase tracking-widest">Men's Day Edition</p>
            </div>
        </div>

        <div className="flex gap-3 flex-wrap justify-center">
             <button 
                onClick={handleGenerateMessage}
                disabled={loading}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all text-sm font-medium disabled:opacity-50"
             >
                <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
                {loading ? "Crafting..." : "New Message"}
             </button>

             <div className="flex gap-2">
                 <button 
                    onClick={handleDownload}
                    disabled={downloading}
                    className="flex items-center gap-2 px-6 py-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold shadow-lg shadow-emerald-900/30 transition-all transform hover:scale-105 border border-emerald-500/50"
                 >
                    <Download size={18} className={downloading ? "animate-bounce" : ""} />
                    {downloading ? "Saving..." : "Download"}
                 </button>
                 
                 <button 
                    onClick={handlePrint}
                    className="flex items-center gap-2 px-6 py-2 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-white font-bold shadow-lg shadow-amber-900/30 transition-all transform hover:scale-105 border border-amber-400/50"
                 >
                    <Printer size={18} />
                    Print
                 </button>
             </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full flex flex-col items-center justify-start px-4 z-0 relative">
        
        {/* Intro Text (No Print) */}
        <div className="no-print text-center mb-8 max-w-2xl">
            <h2 className="text-3xl font-serif-text text-amber-100 mb-2">Celebrating a Great Man</h2>
            <p className="text-slate-400 font-light">
                A token of love and respect for <span className="text-amber-400 font-semibold">{data.recipientName}</span>
            </p>
        </div>

        {/* The Certificate Component */}
        <Certificate data={data} certificateRef={certificateRef} />

        {/* Footer Message (No Print) */}
        <div className="no-print mt-12 flex items-center gap-2 text-slate-600 text-sm">
            <span>Created with</span>
            <Heart size={12} className="text-red-500 fill-red-500" />
            <span>by {data.senderNames.join(' & ')}</span>
        </div>
      </main>

    </div>
  );
}