import React from "react";

const Header = () => {
  return (
    <header className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-gray-900 to-slate-800 text-white">
      {/* Subtle Pattern Overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-transparent via-white to-transparent"></div>
        <div className="absolute top-10 left-20 w-32 h-32 border border-white rounded-full opacity-20"></div>
        <div className="absolute bottom-16 right-32 w-48 h-48 border border-white rounded-full opacity-10"></div>
        <div className="absolute top-32 right-16 w-24 h-24 border border-white rounded-full opacity-15"></div>
      </div>

      {/* Elegant Lines */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent opacity-50"></div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent opacity-50"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 py-4">
        <div className="max-w-2xl mx-auto text-center">
          {/* Main Title */}
          <h1 className="text-2xl md:text-3xl font-light mb-2 tracking-tight">
            <span className="text-white font-extralight">ELEGANT </span>
            <span className="bg-gradient-to-r from-gold-300 via-yellow-200 to-gold-300 bg-clip-text text-transparent font-thin">
              SHIRTS
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xs md:text-sm text-gray-300 font-light mb-3">
            Kemeja berkualitas tinggi dengan desain timeless
          </p>

          {/* Features */}
          <div className="flex justify-center gap-4 text-xs">
            <span className="text-gold-400">Premium</span>
            <span className="text-gray-400">•</span>
            <span className="text-gold-400">Handcrafted</span>
            <span className="text-gray-400">•</span>
            <span className="text-gold-400">Timeless</span>
          </div>
        </div>
      </div>

      {/* Bottom Elegant Border */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-400 to-transparent opacity-30"></div>
    </header>
  );
};

export default Header;
