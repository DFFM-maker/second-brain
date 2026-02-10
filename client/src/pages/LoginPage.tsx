import React from 'react'
import { LoginForm } from '../components/auth/LoginForm'
import { Shield, Cpu, Activity, Zap } from 'lucide-react'

export function LoginPage() {
  return (
    <div className="min-h-screen w-full bg-[#0a0a0a] flex flex-col md:flex-row overflow-hidden font-sans">
      {/* Left Column - Industrial Aesthetic */}
      <div className="hidden md:flex md:w-[45%] relative flex-col justify-between p-12 overflow-hidden border-r border-zinc-900">
        {/* Wood texture / Dark overlay */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20 grayscale" />
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/40 to-transparent" />
        
        {/* Brand */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-8 h-8 bg-[#3d5a45] rounded flex items-center justify-center">
            <Cpu className="w-5 h-5 text-[#88aa91]" />
          </div>
          <span className="text-white font-bold tracking-[0.3em] text-lg uppercase">Defra</span>
        </div>

        {/* Hero Text */}
        <div className="relative z-10 space-y-6 max-w-md">
          <h1 className="text-6xl font-extralight text-white leading-tight">
            Crafting <br />
            <span className="font-bold text-zinc-300 italic">Intelligence.</span>
          </h1>
          <div className="w-1 h-24 bg-[#3d5a45]/50 absolute -left-6 top-2" />
          <p className="text-zinc-400 text-lg leading-relaxed">
            Harnessing industrial precision with production-grade RAG technology for your second brain.
          </p>
        </div>

        {/* Footer info */}
        <div className="relative z-10 flex gap-6 text-[10px] text-zinc-500 font-bold tracking-[0.2em] uppercase">
          <span>Stability</span>
          <span className="text-zinc-700">•</span>
          <span>Precision</span>
          <span className="text-zinc-700">•</span>
          <span>Intelligence</span>
        </div>
      </div>

      {/* Right Column - Login Form */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 relative bg-black">
        <div className="w-full max-w-sm flex flex-col items-center">
          {/* Logo Center */}
          <div className="w-16 h-16 bg-[#3d5a45] rounded-lg mb-6 flex items-center justify-center shadow-lg shadow-[#3d5a45]/20">
            <Cpu className="w-10 h-10 text-[#88aa91]" />
          </div>
          
          <div className="text-center mb-12">
            <h2 className="text-zinc-500 font-bold tracking-[0.3em] text-xs uppercase mb-8">Defra Second Brain AI</h2>
            <h3 className="text-3xl font-bold text-white mb-2">System Access</h3>
            <p className="text-zinc-500 text-sm">Authenticate to initialize workspace</p>
          </div>

          <LoginForm />

          {/* Security Banner */}
          <div className="w-full mt-12 bg-zinc-900/30 border border-zinc-800/50 rounded-xl p-4 flex gap-4 items-start">
            <div className="mt-1">
              <Shield className="w-5 h-5 text-blue-500" />
            </div>
            <div className="space-y-1">
              <h4 className="text-[10px] font-bold text-zinc-300 uppercase tracking-wider">Industrial-Grade Security</h4>
              <p className="text-[10px] text-zinc-500 leading-normal">
                End-to-end encryption active. Your RAG-enhanced data remains isolated within the Defra Second Brain environment.
              </p>
            </div>
          </div>

          <div className="mt-12 text-[9px] text-zinc-700 font-medium tracking-wider">
            © 2024 DEFRA SECOND BRAIN AI. ALL RIGHTS RESERVED.
          </div>
        </div>
      </div>
    </div>
  )
}
