import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Copy, Check } from 'lucide-react';

interface HeaderProps {
  onCopySuccess: () => void;
  contractAddress: string;
}

export function Header({ onCopySuccess, contractAddress }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [copied, setCopied] = useState(false);

  // Initialize theme from localStorage or default to dark
  useEffect(() => {
    const savedTheme = localStorage.getItem('apearmy-theme') as 'dark' | 'light' | null;
    const initialTheme = savedTheme || 'dark';
    setTheme(initialTheme);
    document.documentElement.setAttribute('data-theme', initialTheme);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem('apearmy-theme', nextTheme);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(contractAddress);
    setCopied(true);
    onCopySuccess();
    setTimeout(() => setCopied(false), 2000);
  };

  const shortCA = `${contractAddress.slice(0, 12)}...${contractAddress.slice(-4)}`;

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-[700] h-14 px-5 flex items-center justify-between gap-3 bg-brand-bg/90 backdrop-blur-md border-b border-brand-line">
        <a href="#hero" className="flex items-center gap-2.5 flex-shrink-0 group/logo">
          <div className="w-7 h-7 rounded-full overflow-hidden border border-brand-line-g bg-brand-surface flex items-center justify-center text-sm font-sans font-extrabold text-[#fff] relative">
            <img
              src="/images/coin-logo.png"
              alt="$APEARMY Logo"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-300 group-hover/logo:scale-110"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                const sibling = e.currentTarget.nextElementSibling;
                if (sibling) sibling.classList.remove('hidden');
              }}
            />
            <span className="logo-fallback">🦍</span>
          </div>
          <div>
            <div className="text-xs font-bold tracking-wider text-brand-text font-sans group-hover/logo:text-brand-green transition-colors">$APEARMY</div>
            <div className="hidden sm:block font-mono text-[8px] tracking-widest uppercase text-brand-muted2">Ape Army Borneo</div>
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center justify-center gap-5 flex-1 font-mono text-[9px] uppercase tracking-widest text-brand-muted">
          <a href="#manifesto" className="relative hover:text-brand-text transition-colors duration-200">Manifesto</a>
          <a href="#dashboard" className="relative hover:text-brand-text transition-colors duration-200">Live Data</a>
          <a href="#tokenomics" className="relative hover:text-brand-text transition-colors duration-200">Supply</a>
          <a href="#howtobuy" className="relative hover:text-brand-text transition-colors duration-200">Acquire</a>
          <a href="#roadmap" className="relative hover:text-brand-text transition-colors duration-200">Roadmap</a>
          <a href="#dev" className="relative hover:text-brand-text transition-colors duration-200">Architect</a>
          <a href="#community" className="relative hover:text-brand-text transition-colors duration-200">Community</a>
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={toggleTheme}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-brand-line2 bg-brand-surface font-mono text-[9px] tracking-widest uppercase text-brand-muted hover:border-brand-line-g hover:text-brand-green transition-all"
          >
            {theme === 'dark' ? <Sun size={12} className="text-brand-green" /> : <Moon size={12} className="text-brand-amber" />}
            <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>

          <button
            onClick={handleCopy}
            className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-brand-line bg-brand-surface font-mono text-[8px] tracking-widest text-[#e8eaf0]/80 hover:border-brand-line-g hover:text-brand-text transition-colors max-w-[185px]"
            title="Copy Contract Address"
          >
            <span className="truncate">{shortCA}</span>
            {copied ? <Check size={10} className="text-brand-green" /> : <Copy size={10} />}
          </button>

          <a
            href="https://pump.fun/coin/dAodUZqYXwCxEX891zQ8xYyHCtVZNYVEHmu4wyDpump"
            target="_blank"
            rel="noreferrer referrer"
            className="flex items-center gap-1 px-3 py-1.5 rounded bg-brand-green text-[#fff] font-sans text-[10px] font-bold tracking-wider uppercase shadow-[0_2px_16px_var(--glow-g)] hover:bg-brand-green2 hover:-translate-y-px transition-all"
          >
            ⚡ Buy
          </a>

          {/* Hamburger button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1 text-brand-muted hover:text-brand-text transition-colors"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Sidebar */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[680] bg-brand-bg flex flex-col items-center justify-center gap-5 p-5">
          <button 
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-5 right-5 p-2 text-brand-text"
          >
            <X size={24} />
          </button>
          
          <a
            href="#manifesto"
            onClick={() => setMobileMenuOpen(false)}
            className="font-display text-3xl font-semibold tracking-wider uppercase text-brand-muted hover:text-brand-green transition-colors"
          >
            Manifesto
          </a>
          <a
            href="#dashboard"
            onClick={() => setMobileMenuOpen(false)}
            className="font-display text-3xl font-semibold tracking-wider uppercase text-brand-muted hover:text-brand-green transition-colors"
          >
            Live Data
          </a>
          <a
            href="#tokenomics"
            onClick={() => setMobileMenuOpen(false)}
            className="font-display text-3xl font-semibold tracking-wider uppercase text-brand-muted hover:text-brand-green transition-colors"
          >
            Supply
          </a>
          <a
            href="#howtobuy"
            onClick={() => setMobileMenuOpen(false)}
            className="font-display text-3xl font-semibold tracking-wider uppercase text-brand-muted hover:text-brand-green transition-colors"
          >
            Acquire
          </a>
          <a
            href="#roadmap"
            onClick={() => setMobileMenuOpen(false)}
            className="font-display text-3xl font-semibold tracking-wider uppercase text-brand-muted hover:text-brand-green transition-colors"
          >
            Roadmap
          </a>
          <a
            href="#dev"
            onClick={() => setMobileMenuOpen(false)}
            className="font-display text-3xl font-semibold tracking-wider uppercase text-brand-muted hover:text-brand-green transition-colors"
          >
            Architect
          </a>
          <a
            href="#community"
            onClick={() => setMobileMenuOpen(false)}
            className="font-display text-3xl font-semibold tracking-wider uppercase text-brand-muted hover:text-brand-green transition-colors"
          >
            Community
          </a>

          {/* Copy CA for mobile */}
          <button
            onClick={handleCopy}
            className="mt-6 flex items-center gap-2 px-4 py-2 border rounded-full border-brand-line-g bg-brand-surface font-mono text-[10px] text-[#e8eaf0]/80"
          >
            <span>{copied ? '✓ Copied CA' : 'Copy CA'}</span>
            <Copy size={11} />
          </button>
        </div>
      )}
    </>
  );
}
