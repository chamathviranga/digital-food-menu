import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        <div className="flex min-h-screen flex-col items-center bg-[#121212] pt-6 sm:justify-center sm:pt-0 text-white font-sans">
            <div className="text-center space-y-1 mb-6">
                <Link href="/" className="text-xl font-black tracking-widest text-indigo-500 uppercase">
                    ORDER TAKER
                </Link>
                <div className="text-[9px] uppercase tracking-widest text-gray-500 font-mono">
                    Owner Administration Portal
                </div>
            </div>

            <div className="w-full bg-[#1E1E1E] border border-[#2C2C2C] px-8 py-8 sm:max-w-md rounded-none">
                {children}
            </div>
        </div>
    );
}
