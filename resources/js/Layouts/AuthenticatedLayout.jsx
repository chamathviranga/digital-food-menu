import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function AuthenticatedLayout({ children, header }) {
    const user = usePage().props.auth.user;
    const [showingMobileMenu, setShowingMobileMenu] = useState(false);

    return (
        <div className="min-h-screen bg-[#121212] text-white flex flex-col md:flex-row">
            
            {/* Desktop Sidebar Navigation */}
            <aside className="hidden md:flex flex-col w-64 bg-[#1E1E1E] border-r border-[#2C2C2C] fixed h-full z-20">
                {/* Logo Header */}
                <div className="h-20 flex items-center justify-center border-b border-[#2C2C2C] px-6">
                    <Link href="/" className="text-sm font-black tracking-widest text-indigo-500 uppercase">
                        ORDER TAKER <span className="text-gray-500 text-[10px] tracking-normal font-mono font-normal">v1.0</span>
                    </Link>
                </div>

                {/* Nav Links */}
                <nav className="flex-1 px-4 py-6 space-y-2">
                    <Link 
                        href={route('dashboard')} 
                        className={`flex items-center space-x-3 px-4 py-3 text-xs font-bold tracking-widest uppercase rounded-none transition-all ${
                            route().current('dashboard') 
                                ? 'bg-indigo-600 text-white border-l-2 border-indigo-400' 
                                : 'text-gray-400 hover:text-white hover:bg-[#252525] border-l-2 border-transparent'
                        }`}
                    >
                        <span>ORDERS</span>
                    </Link>
                    <Link 
                        href={route('products.index')} 
                        className={`flex items-center space-x-3 px-4 py-3 text-xs font-bold tracking-widest uppercase rounded-none transition-all ${
                            route().current('products.index') 
                                ? 'bg-indigo-600 text-white border-l-2 border-indigo-400' 
                                : 'text-gray-400 hover:text-white hover:bg-[#252525] border-l-2 border-transparent'
                        }`}
                    >
                        <span>PRODUCTS</span>
                    </Link>
                    <Link 
                        href={route('profile.edit')} 
                        className={`flex items-center space-x-3 px-4 py-3 text-xs font-bold tracking-widest uppercase rounded-none transition-all ${
                            route().current('profile.edit') 
                                ? 'bg-indigo-600 text-white border-l-2 border-indigo-400' 
                                : 'text-gray-400 hover:text-white hover:bg-[#252525] border-l-2 border-transparent'
                        }`}
                    >
                        <span>PROFILE</span>
                    </Link>
                    <Link 
                        href={route('settings.edit')} 
                        className={`flex items-center space-x-3 px-4 py-3 text-xs font-bold tracking-widest uppercase rounded-none transition-all ${
                            route().current('settings.edit') 
                                ? 'bg-indigo-600 text-white border-l-2 border-indigo-400' 
                                : 'text-gray-400 hover:text-white hover:bg-[#252525] border-l-2 border-transparent'
                        }`}
                    >
                        <span>SETTINGS</span>
                    </Link>
                </nav>

                {/* User Info / Log out */}
                <div className="border-t border-[#2C2C2C] p-4 bg-[#1B1B1B] space-y-3">
                    <div className="px-2">
                        <div className="text-[10px] font-black tracking-widest uppercase text-white truncate">
                            {user.name}
                        </div>
                        <div className="text-[9px] font-mono text-gray-500 truncate">
                            {user.email}
                        </div>
                    </div>
                    <Link 
                        method="post" 
                        href={route('logout')} 
                        as="button" 
                        className="w-full border border-[#2C2C2C] hover:border-red-500/30 hover:bg-red-950/10 hover:text-red-400 text-center text-[9px] font-bold tracking-widest uppercase py-2.5 transition-all rounded-none block"
                    >
                        LOG OUT
                    </Link>
                </div>
            </aside>

            {/* Mobile View Top Header */}
            <header className="md:hidden flex h-16 bg-[#1E1E1E] border-b border-[#2C2C2C] items-center justify-between px-4 sticky top-0 z-30">
                <Link href="/" className="text-xs font-black tracking-widest text-indigo-500 uppercase">
                    ORDER TAKER
                </Link>
                <div className="flex items-center space-x-2">
                    <Link 
                        method="post" 
                        href={route('logout')} 
                        as="button" 
                        className="text-[9px] font-bold tracking-widest uppercase border border-[#2C2C2C] px-2.5 py-1 text-gray-400 hover:text-white"
                    >
                        OUT
                    </Link>
                </div>
            </header>

            {/* Main Canvas */}
            <div className="flex-1 md:ml-64 flex flex-col min-w-0">
                
                {/* Optional Sticky Page Header */}
                {header && (
                    <div className="h-16 border-b border-[#2C2C2C] bg-[#1E1E1E] flex items-center justify-between px-4 md:px-8">
                        <h1 className="text-xs tracking-widest font-black uppercase text-white">
                            {header}
                        </h1>
                        <div className="hidden md:block text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                            Shop Owner Panel
                        </div>
                    </div>
                )}

                {/* Sub-page content */}
                <main className="flex-1 p-4 md:p-8">
                    {children}
                </main>
            </div>

            {/* Mobile View Bottom Navigation */}
            <nav className="md:hidden fixed bottom-0 left-0 w-full h-16 bg-[#1E1E1E] border-t border-[#2C2C2C] flex justify-around items-center z-30">
                <Link 
                    href={route('dashboard')} 
                    className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${
                        route().current('dashboard') ? 'text-indigo-400 bg-[#252525]' : 'text-gray-400'
                    }`}
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path>
                    </svg>
                    <span className="text-[8px] font-bold tracking-widest uppercase">ORDERS</span>
                </Link>
                <Link 
                    href={route('products.index')} 
                    className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${
                        route().current('products.index') ? 'text-indigo-400 bg-[#252525]' : 'text-gray-400'
                    }`}
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                    </svg>
                    <span className="text-[8px] font-bold tracking-widest uppercase">PRODUCTS</span>
                </Link>
                <Link 
                    href={route('profile.edit')} 
                    className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${
                        route().current('profile.edit') ? 'text-indigo-400 bg-[#252525]' : 'text-gray-400'
                    }`}
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                    </svg>
                    <span className="text-[8px] font-bold tracking-widest uppercase">PROFILE</span>
                </Link>
                <Link 
                    href={route('settings.edit')} 
                    className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${
                        route().current('settings.edit') ? 'text-indigo-400 bg-[#252525]' : 'text-gray-400'
                    }`}
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                    <span className="text-[8px] font-bold tracking-widest uppercase">SETTINGS</span>
                </Link>
            </nav>
        </div>
    );
}
