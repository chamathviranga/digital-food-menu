import { useEffect, useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';

const t = {
    en: {
        title: "ORDER TRACKING",
        orderId: "ORDER ID",
        table: "TABLE",
        status: "STATUS",
        pending: "PENDING",
        preparing: "PREPARING",
        completed: "COMPLETED",
        cancelled: "CANCELLED",
        statusDescPending: "Your order has been received and is waiting for confirmation.",
        statusDescPreparing: "The kitchen is currently preparing your delicious food.",
        statusDescCompleted: "Your order is ready! Enjoy your meal.",
        statusDescCancelled: "This order has been cancelled.",
        items: "ORDERED ITEMS",
        notes: "SPECIAL INSTRUCTIONS",
        total: "TOTAL AMOUNT",
        backToMenu: "BACK TO DIGITAL MENU",
        refreshStatus: "REFRESH STATUS",
        polling: "Auto-refreshing status...",
        currency: "LKR",
    },
    si: {
        title: "ඇණවුම නිරීක්ෂණය",
        orderId: "ඇණවුම් අංකය",
        table: "මේසය",
        status: "තත්ත්වය",
        pending: "ලැබී ඇත",
        preparing: "සූදානම් කරමින්",
        completed: "සම්පූර්ණයි",
        cancelled: "අවලංගුයි",
        statusDescPending: "ඔබගේ ඇණවුම අප වෙත ලැබී ඇති අතර තහවුරු කරන තෙක් රැඳී තිබේ.",
        statusDescPreparing: "කුස්සිය තුළ ඔබගේ රසවත් ආහාරය සූදානම් කරමින් පවතී.",
        statusDescCompleted: "ඔබේ ඇණවුම සූදානම්! ආහාරය භුක්ති විඳින්න.",
        statusDescCancelled: "මෙම ඇණවුම අවලංගු කර ඇත.",
        items: "ඇණවුම් කළ අයිතම",
        notes: "විශේෂ උපදෙස්",
        total: "මුළු මුදල",
        backToMenu: "ආපසු මෙනුවට",
        refreshStatus: "තත්ත්වය යාවත්කාලීන කරන්න",
        polling: "ස්වයංක්‍රීයව යාවත්කාලීන වෙමින් පවතී...",
        currency: "රු.",
    },
    ta: {
        title: "ஆர்டர் டிராக்கிங்",
        orderId: "ஆர்டர் எண்",
        table: "மேஜை",
        status: "நிலை",
        pending: "நிலுவையில் உள்ளது",
        preparing: "தயாரிக்கப்படுகிறது",
        completed: "முடிந்தது",
        cancelled: "ரத்து செய்யப்பட்டது",
        statusDescPending: "உங்கள் ஆர்டர் பெறப்பட்டது, உறுதிப்படுத்தலுக்காக காத்திருக்கிறது.",
        statusDescPreparing: "சமையலறையில் உங்கள் உணவு தயாரிக்கப்பட்டு வருகிறது.",
        statusDescCompleted: "உங்கள் உணவு தயார்! உணவை அனுபவிக்கவும்.",
        statusDescCancelled: "இந்த ஆர்டர் ரத்து செய்யப்பட்டுள்ளது.",
        items: "ஆர்டர் செய்யப்பட்டவை",
        notes: "சிறப்பு வழிமுறைகள்",
        total: "மொத்த தொகை",
        backToMenu: "மெனுவுக்குத் திரும்பு",
        refreshStatus: "நிலையைப் புதுப்பி",
        polling: "ஆட்டோ புதுப்பிக்கப்படுகிறது...",
        currency: "ரூபா",
    }
};

export default function Show({ order, settings }) {
    const [selectedLanguage, setSelectedLanguage] = useState('en');

    const shopName = settings ? (
        selectedLanguage === 'si' ? settings.shop_name_si :
        selectedLanguage === 'ta' ? settings.shop_name_ta :
        settings.shop_name_en
    ) : null;

    useEffect(() => {
        const savedLang = localStorage.getItem('food_menu_lang');
        if (savedLang) {
            setSelectedLanguage(savedLang);
        }
    }, []);

    // Setup auto-polling every 8 seconds to refresh the page status
    useEffect(() => {
        const interval = setInterval(() => {
            router.reload({ 
                only: ['order'],
                preserveScroll: true 
            });
        }, 8000);

        return () => clearInterval(interval);
    }, []);

    const currentT = t[selectedLanguage || 'en'];

    // Status Styling Helpers
    const getStatusStyle = (status) => {
        switch (status) {
            case 'pending':
                return {
                    text: 'text-yellow-400',
                    border: 'border-yellow-500/30',
                    bg: 'bg-yellow-950/10',
                    label: currentT.pending,
                    desc: currentT.statusDescPending
                };
            case 'preparing':
                return {
                    text: 'text-amber-400',
                    border: 'border-amber-500/30',
                    bg: 'bg-amber-950/10',
                    label: currentT.preparing,
                    desc: currentT.statusDescPreparing
                };
            case 'completed':
                return {
                    text: 'text-green-400',
                    border: 'border-green-500/30',
                    bg: 'bg-green-950/10',
                    label: currentT.completed,
                    desc: currentT.statusDescCompleted
                };
            case 'cancelled':
                return {
                    text: 'text-red-400',
                    border: 'border-red-500/30',
                    bg: 'bg-red-950/10',
                    label: currentT.cancelled,
                    desc: currentT.statusDescCancelled
                };
            default:
                return {
                    text: 'text-gray-400',
                    border: 'border-gray-500/30',
                    bg: 'bg-gray-950/10',
                    label: status.toUpperCase(),
                    desc: ''
                };
        }
    };

    const statusStyle = getStatusStyle(order.status);

    const handleManualRefresh = () => {
        router.reload({ preserveScroll: true });
    };

    return (
        <div className="min-h-screen bg-[#0c0c0d] text-white font-sans flex flex-col p-6 justify-between relative overflow-hidden">
            {/* Background Texture Overlay */}
            <div 
                className="absolute inset-0 pointer-events-none opacity-[0.08]"
                style={{
                    backgroundImage: 'url("https://images.unsplash.com/photo-1508898578281-774ac4893c0c?q=80&w=1600&auto=format&fit=crop")',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundAttachment: 'fixed',
                }}
            />
            <Head title={`Order Status #${order.id}`} />

            {/* Header */}
            <div className="max-w-md w-full mx-auto space-y-6 flex-1 flex flex-col justify-center py-6 relative z-10">
                
                {/* Logo or Title */}
                <div className="text-center space-y-2">
                    {settings?.shop_logo && (
                        <div className="flex justify-center pb-1">
                            <img 
                                src={settings.shop_logo} 
                                alt={shopName || "Logo"} 
                                className="h-16 w-auto object-contain"
                            />
                        </div>
                    )}
                    {shopName && (
                        <div className="text-[9px] font-bold text-gray-400 tracking-[0.2em] uppercase font-mono">
                            {shopName}
                        </div>
                    )}
                    <div className="text-2xl font-black tracking-widest text-[#f2b93b] uppercase">
                        {currentT.title}
                    </div>
                    <div className="text-[9px] uppercase tracking-widest text-gray-500 font-mono flex items-center justify-center space-x-1">
                        <span>{currentT.polling}</span>
                    </div>
                </div>

                {/* Status Box */}
                <div className={`cyber-panel border p-6 text-center space-y-4 ${statusStyle.border} bg-[#161618]/30`}>
                    <div className="flex justify-between items-center border-b border-[#2C2C2C] pb-3 text-left">
                        <div className="space-y-0.5">
                            <span className="text-[9px] text-gray-500 uppercase tracking-widest font-bold font-mono">
                                {currentT.orderId}
                            </span>
                            <span className="font-mono text-sm font-bold text-white block">
                                #{String(order.id).padStart(5, '0')}
                            </span>
                        </div>
                        <div className="text-right space-y-0.5">
                            <span className="text-[9px] text-gray-500 uppercase tracking-widest font-bold font-mono">
                                {currentT.table}
                            </span>
                            <span className="font-mono text-sm font-bold text-amber-500 block">
                                {order.table_number}
                            </span>
                        </div>
                    </div>

                    <div className="py-2">
                        <span className={`inline-block font-mono font-bold tracking-widest text-sm uppercase px-3 py-1 border ${statusStyle.text} ${statusStyle.border} ${statusStyle.bg}`}>
                            {statusStyle.label}
                        </span>
                        <p className="text-[11px] text-gray-400 mt-4 leading-relaxed px-4">
                            {statusStyle.desc}
                        </p>
                    </div>

                    {/* Simple timeline visualization */}
                    <div className="pt-4 border-t border-[#2C2C2C] grid grid-cols-3 gap-1 relative">
                        <div className="absolute top-[26px] left-[16.6%] right-[16.6%] h-[1px] bg-[#2C2C2C] -z-10"></div>
                        <div className="flex flex-col items-center">
                            <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center border text-[8px] font-bold ${
                                order.status !== 'cancelled' ? 'bg-amber-600 border-amber-500' : 'bg-[#121212] border-[#2C2C2C] text-gray-600'
                            }`} />
                            <span className="text-[8px] tracking-wider uppercase font-bold text-gray-500 mt-1.5">{currentT.pending}</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center border text-[8px] font-bold ${
                                ['preparing', 'completed'].includes(order.status) ? 'bg-amber-600 border-amber-500' : 'bg-[#121212] border-[#2C2C2C] text-gray-600'
                            }`} />
                            <span className="text-[8px] tracking-wider uppercase font-bold text-gray-500 mt-1.5">{currentT.preparing}</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center border text-[8px] font-bold ${
                                order.status === 'completed' ? 'bg-green-500 border-green-400' : 'bg-[#121212] border-[#2C2C2C] text-gray-600'
                            }`} />
                            <span className="text-[8px] tracking-wider uppercase font-bold text-gray-500 mt-1.5">{currentT.completed}</span>
                        </div>
                    </div>
                </div>

                {/* Items Breakdown */}
                <div className="cyber-panel p-6 space-y-4 bg-[#161618]/30">
                    <h3 className="text-[10px] text-gray-500 uppercase tracking-widest font-black font-mono border-b border-[#2C2C2C] pb-2">
                        {currentT.items}
                    </h3>
                    
                    <div className="space-y-2">
                        {order.items.map(item => (
                            <div key={item.id} className="flex justify-between text-xs font-mono">
                                <span className="text-gray-300 truncate pr-4">
                                    {item[`product_name_${selectedLanguage}`] || item.product_name_en} <span className="text-amber-500 font-bold">x{item.quantity}</span>
                                </span>
                                <span className="text-white flex-shrink-0">
                                    {currentT.currency} {(parseFloat(item.price) * item.quantity).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                </span>
                            </div>
                        ))}
                    </div>

                    {order.notes && (
                        <div className="pt-3 border-t border-[#2C2C2C] space-y-1">
                            <span className="text-[8px] text-gray-500 uppercase tracking-widest block font-bold font-mono">
                                {currentT.notes}
                            </span>
                            <p className="text-[10px] text-gray-400 italic">
                                "{order.notes}"
                            </p>
                        </div>
                    )}

                    <div className="border-t border-[#2C2C2C] pt-3 flex justify-between items-center">
                        <span className="text-[9px] text-gray-500 uppercase tracking-widest font-bold font-mono">
                            {currentT.total}
                        </span>
                        <span className="font-mono text-sm font-black text-amber-500">
                            {currentT.currency} {parseFloat(order.total_price).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                    </div>
                </div>

                {/* Refresh Buttons */}
                <div className="space-y-2">
                    <button 
                        onClick={handleManualRefresh}
                        className="w-full border border-[#2C2C2C] hover:border-amber-500/50 bg-[#121212] hover:bg-[#1a1a1c] text-white text-[10px] font-bold tracking-widest uppercase py-3.5 transition-colors rounded-none"
                    >
                        {currentT.refreshStatus}
                    </button>
                    <Link 
                        href={`/?tbl_no=${order.table_number}`}
                        className="block w-full bg-[#f2b93b] hover:bg-amber-500 text-black text-[10px] font-bold tracking-widest uppercase py-3.5 text-center transition-colors rounded-none"
                    >
                        {currentT.backToMenu}
                    </Link>
                </div>
            </div>

            <div className="text-center text-[9px] text-gray-600 uppercase tracking-widest font-mono mt-8 relative z-10">
                Powered by Code9Interactive
            </div>
        </div>
    );
}
