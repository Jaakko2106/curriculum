import React from 'react';

interface HeaderProps {
    onMenuToggle: () => void;
    onSearch?: (query: string) => void;
    activeSection?: string;
}

const navItems = [
    { href: '#home', label: 'Etusivu' },
    { href: '#about', label: 'Minusta' },
    { href: '#experience', label: 'Kokemus' },
    { href: '#education', label: 'Opinnot' },
    { href: '#works', label: 'Työt' },
    { href: '#contact', label: 'Yhteys' },
];

const Header: React.FC<HeaderProps> = ({ onMenuToggle, onSearch, activeSection }) => {
    return (
        <header className="bg-white/40 backdrop-blur-lg border-b border-white/20 shadow-sm p-4 flex justify-between items-center fixed w-full top-0 left-0 z-50 transition-all duration-300">
            {/* Left side: Logo */}
            <div className="flex-1 flex justify-start items-center">
                <svg width="40" height="40" viewBox="0 0 100 100" className="mr-3 flex-shrink-0">
                    <rect width="100" height="100" rx="20" fill="#4f46e5"/>
                    <text x="50" y="65" fontFamily="Inter, sans-serif" fontSize="50" fill="white" textAnchor="middle" fontWeight="bold">J</text>
                </svg>
                <span className="text-lg sm:text-xl font-bold text-indigo-700 whitespace-nowrap hidden lg:inline">Jaakko | CV</span>
                <span className="text-lg font-bold text-indigo-700 lg:hidden">J | CV</span>
            </div>

            {/* Center: Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 bg-white/60 p-1.5 rounded-full shadow-inner border border-white/50">
                {navItems.map((item) => (
                    <a
                        key={item.href}
                        href={item.href}
                        className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-300 ${activeSection === item.href.substring(1) ? 'bg-white text-indigo-700 shadow-md' : 'text-gray-500 hover:text-indigo-700'}`}
                    >
                        {item.label}
                    </a>
                ))}
            </nav>

            {/* Right side: Search & Actions */}
            <div className="flex-1 flex justify-end items-center gap-2 sm:gap-4">
                 {/* Search Bar on small-to-medium screens */}
                <div className="mx-4 max-w-xs relative hidden sm:block lg:hidden group">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                        <svg 
                            className="h-4.5 w-4.5 text-indigo-400 group-focus-within:text-indigo-600 transition-colors duration-200" 
                            xmlns="http://www.w3.org/2000/svg" 
                            fill="none" 
                            viewBox="0 0 24 24" 
                            stroke="currentColor"
                            strokeWidth={2.5}
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                    <input 
                        type="text" 
                        placeholder="Etsi projekteja..." 
                        onChange={(e) => onSearch?.(e.target.value)}
                        className="w-full bg-indigo-50/30 border border-transparent focus:bg-white/80 focus:ring-4 focus:ring-indigo-100/50 focus:border-indigo-300 rounded-full py-2.5 pl-10 pr-4 text-sm text-gray-800 placeholder-indigo-300 transition-all outline-none shadow-inner"
                    />
                </div>
                 <a 
                    href="/Jaakko_Kallio_CV.pdf" 
                    download 
                    className="bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-200 transition-all duration-300 ease-in-out text-sm shadow-md inline-flex items-center gap-2 p-2 sm:py-2.5 sm:px-5"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
                    <span className="hidden sm:inline">Lataa CV</span>
                </a>
                {/* Hide menu toggle on large screens */}
                <button 
                    id="menu-toggle" 
                    onClick={onMenuToggle} 
                    className="p-2 rounded-xl text-indigo-700 hover:bg-indigo-50/50 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors lg:hidden"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16"></path>
                    </svg>
                </button>
            </div>
        </header>
    );
};

export default Header;