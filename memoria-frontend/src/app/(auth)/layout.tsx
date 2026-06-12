import { ReactNode } from 'react';
import Link from 'next/link';
import { Camera } from 'lucide-react';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-white flex flex-col lg:flex-row">
      {/* Left side - Visual Composition */}
      <div className="hidden lg:flex w-1/2 relative bg-zinc-50 overflow-hidden items-center justify-center border-r border-zinc-100">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-white z-0" />
        
        {/* Abstract floating elements */}
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-blue-100/50 rounded-full blur-[80px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-rose-50/50 rounded-full blur-[60px]" />
        
        <div className="relative z-10 p-16 max-w-lg">
          <Link href="/" className="inline-flex items-center space-x-3 mb-12 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/20">
              <Camera className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-zinc-900">Memoria</span>
          </Link>
          
          <h2 className="text-5xl font-extrabold text-zinc-900 leading-tight mb-6">
            Your campus <br /> memories, beautifully preserved.
          </h2>
          <p className="text-lg text-zinc-500 leading-relaxed font-light">
            Join the platform designed exclusively for university clubs to curate and share their finest photography.
          </p>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center py-12 px-6 sm:px-12 bg-white relative">
        <div className="lg:hidden absolute top-8 left-8">
           <Link href="/" className="inline-flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <Camera className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-zinc-900">Memoria</span>
          </Link>
        </div>
        
        <div className="w-full max-w-md">
          {children}
        </div>
      </div>
    </div>
  );
}
