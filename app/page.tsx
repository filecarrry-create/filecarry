export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-900/20 to-slate-900 flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-2xl space-y-8 text-center">
        <h1 className="text-5xl md:text-7xl font-light bg-gradient-to-r from-white to-slate-100 bg-clip-text text-transparent drop-shadow-lg">
          filecarry
        </h1>
        <p className="text-xl md:text-2xl text-slate-300 font-light max-w-md mx-auto">
          Fast. Secure. Made for India.
        </p>
        
        <div className="bg-white/5/70 backdrop-blur-xl border border-white/20 rounded-3xl p-8 md:p-12 shadow-2xl">
          <div className="border-3 border-dashed border-white/30 rounded-2xl p-12 md:p-20 hover:border-white/50 transition-all hover:scale-[1.02] cursor-pointer group">
            <h3 className="text-2xl md:text-3xl font-light text-white mb-4 group-hover:text-white transition-colors">
              Drop your files here
            </h3>
            <p className="text-slate-400 text-lg mb-8 max-w-sm mx-auto">
              Up to 2GB. All formats. WhatsApp ready.
            </p>
            <input 
              type="file" 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              accept="*" 
            />
          </div>
          
          <Input 
            placeholder="Hey, check out this file..." 
            className="mt-8 h-16 text-lg bg-white/10 border-white/30 text-white placeholder-slate-400 rounded-2xl focus:border-white/50" 
          />
          
          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <Button className="flex-1 h-16 rounded-2xl text-lg font-light bg-white/10 hover:bg-white/20 border-white/20 text-white">
              📱 WhatsApp
            </Button>
            <Button className="h-16 px-8 rounded-2xl bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 text-white font-light shadow-lg shadow-purple-500/25">
              ✉️ Email
            </Button>
          </div>
        </div>
        
        <div className="text-sm text-slate-500 space-x-4">
          <a href="#" className="hover:text-white/70 transition-colors">Pro</a>
          <span>•</span>
          <a href="#" className="hover:text-white/70 transition-colors">Help</a>
        </div>
      </div>
    </div>
  )
}
