const Footer = () => {
  return (
    <footer className="py-12 border-t border-cyan-500/10 bg-[#050816] text-center text-gray-400 font-mono text-sm relative z-10">
      <div className="max-w-7xl mx-auto px-6 space-y-3">
        <p className="text-cyan-400/80 tracking-wide">
          Built with React, TypeScript & Tailwind CSS
        </p>
        <p className="text-xs text-gray-500">
          © {new Date().getFullYear()} Goutham Baiju. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
