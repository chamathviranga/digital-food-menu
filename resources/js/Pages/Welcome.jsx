import { useState, useEffect, useMemo } from 'react';
import { Head, Link, router } from '@inertiajs/react';

const t = {
    en: {
        welcomeTitle: "Digital Menu",
        welcomeSub: "Scan QR or Tap NFC to Order",
        selectLanguage: "SELECT LANGUAGE",
        tableNumber: "TABLE NUMBER",
        enterTable: "ENTER TABLE NUMBER",
        startOrdering: "START ORDERING",
        food: "FOOD",
        beverages: "BEVERAGES",
        promotions: "PROMOTIONS",
        searchPlaceholder: "Search menu items...",
        addToOrder: "ADD TO ORDER",
        viewCart: "VIEW ORDER CART",
        cartTitle: "YOUR ORDER CART",
        notesPlaceholder: "Special instructions (e.g. no spicy, extra cheese)...",
        placeOrder: "SUBMIT ORDER",
        emptyCart: "Your cart is empty",
        total: "TOTAL",
        backToLanguage: "CHANGE LANGUAGE",
        tableRequired: "Please enter a table number to proceed.",
        currency: "LKR",
        login: "OWNER LOGIN",
        dashboard: "DASHBOARD",
        unavailable: "OUT OF STOCK",
    },
    si: {
        welcomeTitle: "ඩිජිටල් මෙනුව",
        welcomeSub: "ඇණවුම් කිරීමට QR ස්කෑන් කරන්න හෝ NFC තට්ටු කරන්න",
        selectLanguage: "භාෂාව තෝරන්න",
        tableNumber: "මේස අංකය",
        enterTable: "මේස අංකය ඇතුළත් කරන්න",
        startOrdering: "ඇණවුම් කිරීම අරඹන්න",
        food: "ආහාර",
        beverages: "පාන වර්ග",
        promotions: "ප්‍රවර්ධන",
        searchPlaceholder: "මෙනු අයිතම සොයන්න...",
        addToOrder: "ඇණවුමට එක් කරන්න",
        viewCart: "ඇණවුම් කරත්තය බලන්න",
        cartTitle: "ඔබේ ඇණවුම් කරත්තය",
        notesPlaceholder: "විශේෂ උපදෙස් (උදා. සැර නැතුව, චීස් වැඩිපුර)...",
        placeOrder: "ඇණවුම ඉදිරිපත් කරන්න",
        emptyCart: "ඔබේ කරත්තය හිස් ය",
        total: "එකතුව",
        backToLanguage: "භාෂාව වෙනස් කරන්න",
        tableRequired: "ඉදිරියට යාමට කරුණාකර මේස අංකයක් ඇතුළත් කරන්න.",
        currency: "රු.",
        login: "හිමිකරු ඇතුල්වීම",
        dashboard: "පාලක පුවරුව",
        unavailable: "නොමැත",
    },
    ta: {
        welcomeTitle: "நெக்ஸஸ் பிஸ்ட்ரோ",
        welcomeSub: "ஆர்டர் செய்ய QR ஐ ஸ்கேன் செய்யவும் அல்லது NFC ஐத் தட்டவும்",
        selectLanguage: "மொழியைத் தேர்ந்தெடுக்கவும்",
        tableNumber: "மேஜை எண்",
        enterTable: "மேஜை எண்ணை உள்ளிடவும்",
        startOrdering: "ஆர்டர் செய்ய தொடங்கவும்",
        food: "உணவு",
        beverages: "பானங்கள்",
        promotions: "விளம்பரங்கள்",
        searchPlaceholder: "மெனு உருப்படிகளைத் தேடுங்கள்...",
        addToOrder: "ஆர்டரில் சேர்",
        viewCart: "ஆர்டர் கார்ட்டைப் பார்க்கவும்",
        cartTitle: "உங்கள் ஆர்டர் கார்ட்",
        notesPlaceholder: "சிறப்பு வழிமுறைகள் (எ.கா. காரம் குறைவாக, கூடுதல் சீஸ்)...",
        placeOrder: "ஆர்டரை சமர்ப்பிக்கவும்",
        emptyCart: "உங்கள் கார்ட் காலியாக உள்ளது",
        total: "மொத்தம்",
        backToLanguage: "மொழியை மாற்றவும்",
        tableRequired: "தொடர மேஜை எண்ணை உள்ளிடவும்.",
        currency: "ரூபா",
        login: "உரிமையாளர் உள்நுழைவு",
        dashboard: "டாஷ்பொருடு",
        unavailable: "இருப்பு இல்லை",
    }
};

export default function Welcome({ auth, products = [], tableNumber = '', settings }) {
    // Language selection state
    const [selectedLanguage, setSelectedLanguage] = useState(() => {
        return localStorage.getItem('food_menu_lang') || '';
    });

    const welcomeTitle = useMemo(() => {
        const defaultTitle = t[selectedLanguage || 'en']?.welcomeTitle || 'Digital Menu';
        if (!settings) return defaultTitle;
        if (selectedLanguage === 'si' && settings.shop_name_si) return settings.shop_name_si;
        if (selectedLanguage === 'ta' && settings.shop_name_ta) return settings.shop_name_ta;
        return settings.shop_name_en || defaultTitle;
    }, [settings, selectedLanguage]);

    const [tableNum, setTableNum] = useState(() => {
        const urlParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
        const queryTbl = urlParams ? urlParams.get('tbl_no') : '';
        return queryTbl || tableNumber || localStorage.getItem('food_menu_table') || 'QR';
    });

    // Save table number to local storage if passed in URL
    useEffect(() => {
        const urlParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
        const queryTbl = urlParams ? urlParams.get('tbl_no') : '';
        const resolvedTable = queryTbl || tableNumber;
        if (resolvedTable) {
            setTableNum(resolvedTable);
            localStorage.setItem('food_menu_table', resolvedTable);
        }
    }, [tableNumber]);

    const [langStep, setLangStep] = useState(!selectedLanguage);
    const [searchQuery, setSearchQuery] = useState('');
    const [cart, setCart] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [orderNotes, setOrderNotes] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');

    const currentT = t[selectedLanguage || 'en'];

    // Handle language selection
    const handleLanguageSelect = (lang) => {
        setSelectedLanguage(lang);
        localStorage.setItem('food_menu_lang', lang);
        
        // Bypasses any table number input, directly showing the menu
        setLangStep(false);
    };

    // Handle initial setup step submission (table number + language confirmed)
    const handleStartOrdering = (e) => {
        e.preventDefault();
        if (!tableNum.trim()) {
            setErrorMsg(currentT.tableRequired);
            return;
        }
        localStorage.setItem('food_menu_table', tableNum);
        setLangStep(false);
        setErrorMsg('');
    };

    // Filter products globally or by search
    const filteredProducts = useMemo(() => {
        if (!searchQuery.trim()) return products;
        const query = searchQuery.toLowerCase();
        return products.filter(product => {
            const name = (product[`name_${selectedLanguage}`] || product.name_en || '').toLowerCase();
            const desc = (product[`description_${selectedLanguage}`] || product.description_en || '').toLowerCase();
            return name.includes(query) || desc.includes(query);
        });
    }, [products, searchQuery, selectedLanguage]);

    // Group products by category ID, then category type
    const groupedProducts = useMemo(() => {
        const groups = {
            food: {},
            beverage: {},
            promotion: {}
        };

        filteredProducts.forEach(product => {
            const cat = product.category || { id: 0, name_en: 'Uncategorized', name_si: 'වෙනත්', name_ta: 'மற்றவை', type: 'food', sort_order: 999 };
            const type = cat.type || 'food';
            const catId = cat.id;

            if (!groups[type][catId]) {
                groups[type][catId] = {
                    category: cat,
                    products: []
                };
            }
            groups[type][catId].products.push(product);
        });

        const sortedGroups = {};
        Object.keys(groups).forEach(type => {
            sortedGroups[type] = Object.values(groups[type]).sort((a, b) => {
                return (a.category.sort_order ?? 0) - (b.category.sort_order ?? 0);
            });
        });

        return sortedGroups;
    }, [filteredProducts]);

    // Cart management
    const addToCart = (product) => {
        setCart(prevCart => {
            const existing = prevCart.find(item => item.id === product.id);
            if (existing) {
                return prevCart.map(item => 
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prevCart, { ...product, quantity: 1 }];
        });
    };

    const updateQuantity = (productId, delta) => {
        setCart(prevCart => {
            return prevCart.map(item => {
                if (item.id === productId) {
                    const newQty = item.quantity + delta;
                    return newQty > 0 ? { ...item, quantity: newQty } : null;
                }
                return item;
            }).filter(Boolean);
        });
    };

    const cartTotal = useMemo(() => {
        return cart.reduce((total, item) => total + (parseFloat(item.price) * item.quantity), 0);
    }, [cart]);

    const cartCount = useMemo(() => {
        return cart.reduce((count, item) => count + item.quantity, 0);
    }, [cart]);

    // Submit Order
    const handleSubmitOrder = () => {
        if (!tableNum.trim()) {
            alert(currentT.tableRequired);
            return;
        }

        setIsSubmitting(true);

        router.post(route('orders.store'), {
            table_number: tableNum,
            notes: orderNotes,
            items: cart.map(item => ({
                product_id: item.id,
                quantity: item.quantity
            }))
        }, {
            onSuccess: () => {
                // Clear cart locally
                setCart([]);
                setOrderNotes('');
                setIsCartOpen(false);
                setIsSubmitting(false);
            },
            onError: (errors) => {
                setIsSubmitting(false);
                alert(errors.items || 'An error occurred while placing the order. Please try again.');
            }
        });
    };

    // Helper to get localized product details
    const getLocalizedName = (product) => {
        return product[`name_${selectedLanguage}`] || product.name_en;
    };

    const getLocalizedDesc = (product) => {
        return product[`description_${selectedLanguage}`] || product.description_en || '';
    };

    // Smooth scroll handler
    const scrollToCategory = (catId) => {
        const el = document.getElementById(catId);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    // Featured circle image items
    const featuredCircleItems = useMemo(() => {
        return products.filter(p => p.image_path).slice(0, 5);
    }, [products]);

    if (langStep) {
        return (
            <div className="min-h-screen bg-[#0c0c0d] flex flex-col justify-between p-6 text-white font-sans relative overflow-hidden">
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
                <Head>
                    <title>Select Language</title>
                    <link rel="preconnect" href="https://fonts.googleapis.com" />
                    <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                    <link href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&family=Outfit:wght@400;700;900&family=Space+Grotesk:wght@400;700&display=swap" rel="stylesheet" />
                </Head>
                
                {/* Header */}
                <div className="flex justify-between items-center max-w-lg w-full mx-auto pt-2 z-10">
                    <span className="font-mono text-[9px] tracking-widest text-gray-600">NEXUS MENU SYSTEM</span>
                </div>

                {/* Main Selector */}
                <div className="max-w-md w-full mx-auto my-auto space-y-8 z-10">
                    <div className="text-center space-y-3">
                        {settings?.shop_logo && (
                            <div className="flex justify-center pb-2">
                                <img 
                                    src={settings.shop_logo} 
                                    alt={welcomeTitle} 
                                    className="h-20 max-w-[200px] object-contain"
                                />
                            </div>
                        )}
                        <div className="text-[#f2b93b] font-mono tracking-[0.2em] text-[10px] uppercase font-bold">
                            Welcome To
                        </div>
                        <div className="text-4xl md:text-5xl font-black tracking-widest text-[#f2b93b] font-sans uppercase">
                            {welcomeTitle}
                        </div>
                        <div className="text-orange-500 font-extrabold text-3xl tracking-widest font-sans uppercase">
                            MENU
                        </div>
                        <div className="text-[10px] uppercase tracking-widest text-gray-500 font-mono">
                            {currentT.welcomeSub}
                        </div>
                        
                        {/* Decorative print dots */}
                        <div className="flex justify-center space-x-1.5 pt-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-gray-600"></span>
                            <span className="w-1.5 h-1.5 rounded-full bg-gray-600"></span>
                            <span className="w-1.5 h-1.5 rounded-full bg-gray-600"></span>
                            <span className="w-1.5 h-1.5 rounded-full bg-gray-600"></span>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="text-center text-[10px] text-gray-400 uppercase tracking-widest font-bold font-mono">
                            [ {currentT.selectLanguage} ]
                        </div>
                        <div className="grid grid-cols-1 gap-3">
                            <button 
                                onClick={() => handleLanguageSelect('en')}
                                className="bg-[#121212] border border-[#2C2C2C] hover:border-amber-500 text-white font-bold py-4 text-center tracking-widest uppercase transition-all rounded-none hover:bg-[#1a1a1c] flex flex-col items-center justify-center space-y-0.5"
                            >
                                <span className="text-sm">English</span>
                                <span className="text-[8px] text-gray-500 tracking-wider font-mono">SYSTEM STANDARD ENGLISH</span>
                            </button>
                            <button 
                                onClick={() => handleLanguageSelect('si')}
                                className="bg-[#121212] border border-[#2C2C2C] hover:border-amber-500 text-white font-bold py-4 text-center tracking-widest transition-all rounded-none hover:bg-[#1a1a1c] flex flex-col items-center justify-center space-y-0.5"
                            >
                                <span className="text-sm">සිංහල</span>
                                <span className="text-[8px] text-gray-500 tracking-wider font-mono">සිංහල භාෂාවෙන් ඇණවුම් කරන්න</span>
                            </button>
                            <button 
                                onClick={() => handleLanguageSelect('ta')}
                                className="bg-[#121212] border border-[#2C2C2C] hover:border-amber-500 text-white font-bold py-4 text-center tracking-widest transition-all rounded-none hover:bg-[#1a1a1c] flex flex-col items-center justify-center space-y-0.5"
                            >
                                <span className="text-sm">தமிழ்</span>
                                <span className="text-[8px] text-gray-500 tracking-wider font-mono">தமிழில் உணவு மெனுவை பார்க்க</span>
                            </button>
                        </div>
                    </div>
                </div>

                <div className="text-center text-[9px] text-gray-700 uppercase tracking-widest font-mono">
                    All rights reserved &copy; {new Date().getFullYear()}
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0c0c0d] text-white font-sans flex flex-col pb-24 relative overflow-hidden">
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
            <Head>
                <title>Digital Menu</title>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&family=Outfit:wght@400;700;900&family=Space+Grotesk:wght@400;700&display=swap" rel="stylesheet" />
            </Head>

            {/* Centered Single-Column Print Menu Card Layout */}
            <div className="flex-1 max-w-3xl w-full mx-auto flex flex-col items-stretch">
                
                {/* Interactive Print-Style Menu Card List */}
                <main className="flex-1 p-6 md:p-10 space-y-8">
                    
                    {/* Menu Header Area */}
                    <div className="flex justify-between items-start border-b-2 border-amber-500/20 pb-4">
                        <div className="flex items-center space-x-4">
                            {settings?.shop_logo && (
                                <div className="w-12 h-12 bg-[#121212] border border-[#2C2C2C] p-1 flex items-center justify-center">
                                    <img src={settings.shop_logo} alt={welcomeTitle} className="w-full h-full object-contain" />
                                </div>
                            )}
                            <div className="space-y-1">
                                <h1 className="text-2xl md:text-3xl font-black tracking-widest text-[#f2b93b] font-sans uppercase">
                                    {welcomeTitle}
                                </h1>
                                <div className="text-[9px] text-gray-500 tracking-[0.2em] font-mono uppercase">
                                    SELECT ITEMS TO TRANSMIT TO KITCHEN
                                </div>
                            </div>
                        </div>

                        {/* White dot grid decorative detail */}
                        <div className="flex flex-col space-y-1">
                            <div className="flex space-x-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-gray-600"></span>
                                <span className="w-1.5 h-1.5 rounded-full bg-gray-600"></span>
                            </div>
                            <div className="flex space-x-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-gray-600"></span>
                                <span className="w-1.5 h-1.5 rounded-full bg-gray-600"></span>
                            </div>
                        </div>
                    </div>

                    {/* Interactive Search */}
                    <div className="relative">
                        <input 
                            type="text" 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder={currentT.searchPlaceholder}
                            className="block w-full bg-[#121212] border border-[#2C2C2C] text-white rounded-none focus:border-amber-500 focus:ring-0 text-xs py-3.5 px-4"
                        />
                        {searchQuery && (
                            <button 
                                onClick={() => setSearchQuery('')}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white text-xs font-bold font-mono"
                            >
                                CLEAR
                            </button>
                        )}
                    </div>

                    {/* Quick Scroll Anchors Bar */}
                    <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-none border-b border-[#2C2C2C]">
                        {groupedProducts.food.length > 0 && (
                            <button 
                                onClick={() => scrollToCategory('cuisine')}
                                className="bg-[#121212] border border-[#2C2C2C] hover:border-amber-500/50 px-3.5 py-2 text-[9px] font-bold tracking-widest uppercase text-gray-400 hover:text-white whitespace-nowrap transition-colors"
                            >
                                {currentT.food}
                            </button>
                        )}
                        {groupedProducts.beverage.length > 0 && (
                            <button 
                                onClick={() => scrollToCategory('elixirs')}
                                className="bg-[#121212] border border-[#2C2C2C] hover:border-amber-500/50 px-3.5 py-2 text-[9px] font-bold tracking-widest uppercase text-gray-400 hover:text-white whitespace-nowrap transition-colors"
                            >
                                {currentT.beverages}
                            </button>
                        )}
                        {groupedProducts.promotion.length > 0 && (
                            <button 
                                onClick={() => scrollToCategory('offers')}
                                className="bg-[#121212] border border-[#2C2C2C] hover:border-amber-500/50 px-3.5 py-2 text-[9px] font-bold tracking-widest uppercase text-gray-400 hover:text-white whitespace-nowrap transition-colors"
                            >
                                {currentT.promotions}
                            </button>
                        )}
                    </div>

                    {/* Food Items List (Dotted layout like print card) */}
                    <div className="space-y-10">
                        {/* 1. CUISINE (Food) */}
                        {groupedProducts.food.length > 0 && (
                            <div id="cuisine" className="space-y-8">
                                <h2 className="text-2xl text-[#f2b93b] italic tracking-wide pb-1 border-b border-[#2C2C2C]/50" style={{ fontFamily: "'Dancing Script', cursive" }}>
                                    {currentT.food}
                                </h2>
                                
                                {groupedProducts.food.map(({ category, products: catProducts }) => (
                                    <div key={category.id} className="space-y-4">
                                        <h3 className="text-xs font-black tracking-widest text-[#f2b93b]/70 font-mono uppercase pl-2 border-l-2 border-amber-500/40">
                                            {category[`name_${selectedLanguage}`] || category.name_en}
                                        </h3>
                                        <div className="grid grid-cols-1 gap-4">
                                            {catProducts.map(product => {
                                                const cartItem = cart.find(item => item.id === product.id);
                                                return (
                                                    <div key={product.id} className="group flex space-x-4 items-start bg-[#161618]/30 hover:bg-[#1c1c1f]/40 p-4 border border-[#2C2C2C]/30 hover:border-amber-500/20 transition-all duration-300">
                                                        {/* Food Image */}
                                                        <div className="w-16 h-16 md:w-20 md:h-20 rounded-none border border-[#2C2C2C] overflow-hidden bg-[#121212] flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
                                                            {product.image_path ? (
                                                                <img 
                                                                    src={product.image_path} 
                                                                    alt={getLocalizedName(product)} 
                                                                    className="w-full h-full object-cover"
                                                                />
                                                            ) : (
                                                                <div className="w-full h-full flex items-center justify-center bg-gradient-to-tr from-amber-950/40 to-yellow-950/40">
                                                                    <span className="text-[9px] font-mono text-gray-500 tracking-widest uppercase">NEXUS</span>
                                                                </div>
                                                            )}
                                                        </div>

                                                        {/* Details */}
                                                        <div className="flex-1 min-w-0 space-y-1.5 pt-0.5">
                                                            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between w-full gap-1.5 md:gap-0">
                                                                <div className="flex items-baseline justify-between md:justify-start flex-1 min-w-0 w-full">
                                                                    <span className="font-bold text-gray-100 text-sm md:text-base tracking-wide group-hover:text-amber-400 transition-colors uppercase font-sans truncate pr-2">
                                                                        {getLocalizedName(product)}
                                                                    </span>
                                                                    <span className="hidden md:inline flex-1 border-b border-dotted border-gray-600/70 mx-2 h-0 min-w-[15px] group-hover:border-amber-400/50 transition-colors"></span>
                                                                </div>
                                                                <div className="flex items-center justify-between md:justify-end space-x-3 flex-shrink-0 w-full md:w-auto mt-0.5 md:mt-0">
                                                                    <span className="font-mono text-xs md:text-sm font-black text-amber-500">
                                                                        {currentT.currency} {parseFloat(product.price).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                                    </span>
                                                                    {cartItem ? (
                                                                        <div className="flex items-center border border-[#2C2C2C] bg-[#121212] h-7">
                                                                            <button 
                                                                                onClick={() => updateQuantity(product.id, -1)}
                                                                                className="px-2 py-0.5 text-xs hover:bg-[#252525] font-bold text-gray-400 hover:text-white active:scale-95"
                                                                            >
                                                                                -
                                                                            </button>
                                                                            <span className="px-1.5 font-mono text-[10px] font-bold text-amber-500 select-none">
                                                                                {cartItem.quantity}
                                                                            </span>
                                                                            <button 
                                                                                onClick={() => updateQuantity(product.id, 1)}
                                                                                className="px-2 py-0.5 text-xs hover:bg-[#252525] font-bold text-gray-400 hover:text-white active:scale-95"
                                                                            >
                                                                                +
                                                                            </button>
                                                                        </div>
                                                                    ) : (
                                                                        <button 
                                                                            onClick={() => addToCart(product)}
                                                                            className="bg-[#121212] border border-[#2C2C2C] hover:border-amber-500/50 text-[9px] font-bold tracking-widest uppercase px-2.5 py-1 text-gray-300 hover:text-white transition-colors active:scale-95"
                                                                        >
                                                                            + ADD
                                                                        </button>
                                                                    )}
                                                                </div>
                                                            </div>
                                                            {getLocalizedDesc(product) && (
                                                                <p className="text-[10px] md:text-xs text-gray-400/80 leading-relaxed max-w-[95%] font-sans pl-0.5">
                                                                    {getLocalizedDesc(product)}
                                                                </p>
                                                            )}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* 2. ELIXIRS (Beverages) */}
                        {groupedProducts.beverage.length > 0 && (
                            <div id="elixirs" className="space-y-8">
                                <h2 className="text-2xl text-[#f2b93b] italic tracking-wide pb-1 border-b border-[#2C2C2C]/50" style={{ fontFamily: "'Dancing Script', cursive" }}>
                                    {currentT.beverages}
                                </h2>
                                
                                {groupedProducts.beverage.map(({ category, products: catProducts }) => (
                                    <div key={category.id} className="space-y-4">
                                        <h3 className="text-xs font-black tracking-widest text-[#f2b93b]/70 font-mono uppercase pl-2 border-l-2 border-amber-500/40">
                                            {category[`name_${selectedLanguage}`] || category.name_en}
                                        </h3>
                                        <div className="grid grid-cols-1 gap-4">
                                            {catProducts.map(product => {
                                                const cartItem = cart.find(item => item.id === product.id);
                                                return (
                                                    <div key={product.id} className="group flex space-x-4 items-start bg-[#161618]/30 hover:bg-[#1c1c1f]/40 p-4 border border-[#2C2C2C]/30 hover:border-amber-500/20 transition-all duration-300">
                                                        {/* Beverage Image */}
                                                        <div className="w-16 h-16 md:w-20 md:h-20 rounded-none border border-[#2C2C2C] overflow-hidden bg-[#121212] flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
                                                            {product.image_path ? (
                                                                <img 
                                                                    src={product.image_path} 
                                                                    alt={getLocalizedName(product)} 
                                                                    className="w-full h-full object-cover"
                                                                />
                                                            ) : (
                                                                <div className="w-full h-full flex items-center justify-center bg-gradient-to-tr from-amber-950/40 to-yellow-950/40">
                                                                    <span className="text-[9px] font-mono text-gray-500 tracking-widest uppercase">NEXUS</span>
                                                                </div>
                                                            )}
                                                        </div>

                                                        {/* Details */}
                                                        <div className="flex-1 min-w-0 space-y-1.5 pt-0.5">
                                                            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between w-full gap-1.5 md:gap-0">
                                                                <div className="flex items-baseline justify-between md:justify-start flex-1 min-w-0 w-full">
                                                                    <span className="font-bold text-gray-100 text-sm md:text-base tracking-wide group-hover:text-amber-400 transition-colors uppercase font-sans truncate pr-2">
                                                                        {getLocalizedName(product)}
                                                                    </span>
                                                                    <span className="hidden md:inline flex-1 border-b border-dotted border-gray-600/70 mx-2 h-0 min-w-[15px] group-hover:border-amber-400/50 transition-colors"></span>
                                                                </div>
                                                                <div className="flex items-center justify-between md:justify-end space-x-3 flex-shrink-0 w-full md:w-auto mt-0.5 md:mt-0">
                                                                    <span className="font-mono text-xs md:text-sm font-black text-amber-500">
                                                                        {currentT.currency} {parseFloat(product.price).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                                    </span>
                                                                    {cartItem ? (
                                                                        <div className="flex items-center border border-[#2C2C2C] bg-[#121212] h-7">
                                                                            <button 
                                                                                onClick={() => updateQuantity(product.id, -1)}
                                                                                className="px-2 py-0.5 text-xs hover:bg-[#252525] font-bold text-gray-400 hover:text-white active:scale-95"
                                                                            >
                                                                                -
                                                                            </button>
                                                                            <span className="px-1.5 font-mono text-[10px] font-bold text-amber-500 select-none">
                                                                                {cartItem.quantity}
                                                                            </span>
                                                                            <button 
                                                                                onClick={() => updateQuantity(product.id, 1)}
                                                                                className="px-2 py-0.5 text-xs hover:bg-[#252525] font-bold text-gray-400 hover:text-white active:scale-95"
                                                                            >
                                                                                +
                                                                            </button>
                                                                        </div>
                                                                    ) : (
                                                                        <button 
                                                                            onClick={() => addToCart(product)}
                                                                            className="bg-[#121212] border border-[#2C2C2C] hover:border-amber-500/50 text-[9px] font-bold tracking-widest uppercase px-2.5 py-1 text-gray-300 hover:text-white transition-colors active:scale-95"
                                                                        >
                                                                            + ADD
                                                                        </button>
                                                                    )}
                                                                </div>
                                                            </div>
                                                            {getLocalizedDesc(product) && (
                                                                <p className="text-[10px] md:text-xs text-gray-400/80 leading-relaxed max-w-[95%] font-sans pl-0.5">
                                                                    {getLocalizedDesc(product)}
                                                                </p>
                                                            )}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* 3. OFFERS (Promotions) */}
                        {groupedProducts.promotion.length > 0 && (
                            <div id="offers" className="space-y-8">
                                <h2 className="text-2xl text-[#f2b93b] italic tracking-wide pb-1 border-b border-[#2C2C2C]/50" style={{ fontFamily: "'Dancing Script', cursive" }}>
                                    {currentT.promotions}
                                </h2>
                                
                                {groupedProducts.promotion.map(({ category, products: catProducts }) => (
                                    <div key={category.id} className="space-y-4">
                                        <h3 className="text-xs font-black tracking-widest text-[#f2b93b]/70 font-mono uppercase pl-2 border-l-2 border-amber-500/40">
                                            {category[`name_${selectedLanguage}`] || category.name_en}
                                        </h3>
                                        <div className="grid grid-cols-1 gap-4">
                                            {catProducts.map(product => {
                                                const cartItem = cart.find(item => item.id === product.id);
                                                return (
                                                    <div key={product.id} className="group flex space-x-4 items-start bg-[#161618]/30 hover:bg-[#1c1c1f]/40 p-4 border border-[#2C2C2C]/30 hover:border-amber-500/20 transition-all duration-300">
                                                        {/* Promotion Image */}
                                                        <div className="w-16 h-16 md:w-20 md:h-20 rounded-none border border-[#2C2C2C] overflow-hidden bg-[#121212] flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
                                                            {product.image_path ? (
                                                                <img 
                                                                    src={product.image_path} 
                                                                    alt={getLocalizedName(product)} 
                                                                    className="w-full h-full object-cover"
                                                                />
                                                            ) : (
                                                                <div className="w-full h-full flex items-center justify-center bg-gradient-to-tr from-amber-950/40 to-yellow-950/40">
                                                                    <span className="text-[9px] font-mono text-gray-500 tracking-widest uppercase">NEXUS</span>
                                                                </div>
                                                            )}
                                                        </div>

                                                        {/* Details */}
                                                        <div className="flex-1 min-w-0 space-y-1.5 pt-0.5">
                                                            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between w-full gap-1.5 md:gap-0">
                                                                <div className="flex items-baseline justify-between md:justify-start flex-1 min-w-0 w-full">
                                                                    <span className="font-bold text-gray-100 text-sm md:text-base tracking-wide group-hover:text-amber-400 transition-colors uppercase font-sans truncate pr-2">
                                                                        {getLocalizedName(product)}
                                                                    </span>
                                                                    <span className="hidden md:inline flex-1 border-b border-dotted border-gray-600/70 mx-2 h-0 min-w-[15px] group-hover:border-amber-400/50 transition-colors"></span>
                                                                </div>
                                                                <div className="flex items-center justify-between md:justify-end space-x-3 flex-shrink-0 w-full md:w-auto mt-0.5 md:mt-0">
                                                                    <span className="font-mono text-xs md:text-sm font-black text-amber-500">
                                                                        {currentT.currency} {parseFloat(product.price).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                                    </span>
                                                                    {cartItem ? (
                                                                        <div className="flex items-center border border-[#2C2C2C] bg-[#121212] h-7">
                                                                            <button 
                                                                                onClick={() => updateQuantity(product.id, -1)}
                                                                                className="px-2 py-0.5 text-xs hover:bg-[#252525] font-bold text-gray-400 hover:text-white active:scale-95"
                                                                            >
                                                                                -
                                                                            </button>
                                                                            <span className="px-1.5 font-mono text-[10px] font-bold text-amber-500 select-none">
                                                                                {cartItem.quantity}
                                                                            </span>
                                                                            <button 
                                                                                onClick={() => updateQuantity(product.id, 1)}
                                                                                className="px-2 py-0.5 text-xs hover:bg-[#252525] font-bold text-gray-400 hover:text-white active:scale-95"
                                                                            >
                                                                                +
                                                                            </button>
                                                                        </div>
                                                                    ) : (
                                                                        <button 
                                                                            onClick={() => addToCart(product)}
                                                                            className="bg-[#121212] border border-[#2C2C2C] hover:border-amber-500/50 text-[9px] font-bold tracking-widest uppercase px-2.5 py-1 text-gray-300 hover:text-white transition-colors active:scale-95"
                                                                        >
                                                                            + ADD
                                                                        </button>
                                                                    )}
                                                                </div>
                                                            </div>
                                                            {getLocalizedDesc(product) && (
                                                                <p className="text-[10px] md:text-xs text-gray-400/80 leading-relaxed max-w-[95%] font-sans pl-0.5">
                                                                    {getLocalizedDesc(product)}
                                                                </p>
                                                            )}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                        
                        {filteredProducts.length === 0 && (
                            <div className="bg-[#1E1E1E] border border-[#2C2C2C] p-12 text-center text-gray-500 font-mono text-[10px] uppercase tracking-widest">
                                No items found matching criteria
                            </div>
                        )}
                    </div>

                    {/* Footnote links */}
                    <div className="pt-8 border-t border-[#2C2C2C] flex flex-wrap justify-between items-center gap-4 text-[9px] font-mono tracking-widest text-gray-500 mt-12">
                        <div className="flex items-center space-x-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500/50"></span>
                            <button 
                                onClick={() => setLangStep(true)}
                                className="hover:text-amber-500 uppercase font-bold transition-colors"
                            >
                                [ {currentT.backToLanguage} ]
                            </button>
                        </div>

                        {tableNum && (
                            <span className="font-mono text-[9px] font-bold text-amber-500/70 uppercase tracking-widest">
                                {currentT.tableNumber}: {tableNum}
                            </span>
                        )}
                    </div>
                </main>
            </div>

            {/* Sticky Bottom Cart Bar */}
            {cartCount > 0 && (
                <div className="fixed bottom-0 left-0 w-full bg-[#1E1E1E] border-t border-[#2C2C2C] p-4 flex items-center justify-between z-40 max-w-4xl mx-auto md:left-1/2 md:-translate-x-1/2 shadow-[0_-8px_30px_rgba(0,0,0,0.5)]">
                    <div className="space-y-0.5">
                        <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold block">
                            {cartCount} {cartCount === 1 ? 'ITEM' : 'ITEMS'} SELECTED
                        </span>
                        <span className="font-mono text-sm font-black text-amber-500">
                            {currentT.total}: {currentT.currency} {cartTotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                    </div>

                    <button 
                        onClick={() => setIsCartOpen(true)}
                        className="bg-[#f2b93b] hover:bg-amber-500 text-black text-[10px] font-black tracking-widest uppercase py-3 px-6 transition-colors rounded-none"
                    >
                        {currentT.viewCart}
                    </button>
                </div>
            )}

            {/* Cart Modal / Drawer */}
            {isCartOpen && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end">
                    <div className="w-full max-w-md bg-[#1E1E1E] border-l border-[#2C2C2C] h-full flex flex-col justify-between p-6 overflow-y-auto">
                        <div className="space-y-6">
                            <div className="flex justify-between items-center border-b border-[#2C2C2C] pb-4">
                                <h2 className="text-xs font-black tracking-widest uppercase text-white font-mono">
                                    [ {currentT.cartTitle} ]
                                </h2>
                                <button 
                                    onClick={() => setIsCartOpen(false)}
                                    className="font-mono text-[10px] text-gray-500 hover:text-white uppercase tracking-widest font-bold"
                                >
                                    CLOSE
                                </button>
                            </div>

                            {/* Cart Items List */}
                            <div className="space-y-3 max-h-[40vh] overflow-y-auto pr-1">
                                {cart.map(item => (
                                    <div key={item.id} className="flex justify-between items-center bg-[#121212] border border-[#2C2C2C] p-3">
                                        <div className="min-w-0 flex-1 pr-3">
                                            <h4 className="text-[11px] font-bold uppercase tracking-wider text-white truncate">
                                                {getLocalizedName(item)}
                                            </h4>
                                            <span className="font-mono text-[10px] text-gray-500">
                                                {currentT.currency} {parseFloat(item.price).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                            </span>
                                        </div>

                                        <div className="flex items-center space-x-3">
                                            <span className="font-mono text-[11px] font-bold text-amber-500">
                                                {currentT.currency} {(parseFloat(item.price) * item.quantity).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                            </span>
                                            
                                            <div className="flex items-center border border-[#2C2C2C] bg-[#1E1E1E]">
                                                <button 
                                                    onClick={() => updateQuantity(item.id, -1)}
                                                    className="px-2 py-0.5 text-xs hover:bg-[#252525] font-bold text-gray-400"
                                                >
                                                    -
                                                </button>
                                                <span className="px-2 font-mono text-[10px] font-bold text-amber-500">
                                                    {item.quantity}
                                                </span>
                                                <button 
                                                    onClick={() => updateQuantity(item.id, 1)}
                                                    className="px-2 py-0.5 text-xs hover:bg-[#252525] font-bold text-gray-400"
                                                >
                                                    +
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Notes */}
                            <div className="space-y-2">
                                <label className="text-[9px] text-gray-500 uppercase tracking-widest font-mono font-bold block">
                                    ADDITIONAL NOTES
                                </label>
                                <textarea 
                                    rows="3"
                                    value={orderNotes}
                                    onChange={(e) => setOrderNotes(e.target.value)}
                                    placeholder={currentT.notesPlaceholder}
                                    className="block w-full bg-[#121212] border border-[#2C2C2C] text-white rounded-none focus:border-amber-500 focus:ring-0 text-xs py-3 px-4 resize-none"
                                />
                            </div>

                            {/* Table Number */}
                            <div className="space-y-2">
                                <label className="text-[9px] text-gray-500 uppercase tracking-widest font-mono font-bold block">
                                    {currentT.tableNumber}
                                </label>
                                <input 
                                    type="text"
                                    value={tableNum}
                                    onChange={(e) => setTableNum(e.target.value)}
                                    placeholder={currentT.enterTable}
                                    className="block w-full bg-[#121212] border border-[#2C2C2C] text-white rounded-none focus:border-amber-500 focus:ring-0 text-xs py-3 px-4 font-mono font-bold"
                                    required
                                />
                            </div>
                        </div>

                        {/* Order Summary & Submit */}
                        <div className="border-t border-[#2C2C2C] pt-6 space-y-4 bg-[#1E1E1E]">
                            <div className="flex justify-between items-center">
                                <span className="text-[10px] font-bold tracking-widest uppercase text-gray-500 font-mono">
                                    {currentT.total}
                                </span>
                                <span className="font-mono text-lg font-black text-amber-500">
                                    {currentT.currency} {cartTotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                </span>
                            </div>

                            <button 
                                onClick={handleSubmitOrder}
                                disabled={isSubmitting}
                                className="w-full bg-[#f2b93b] hover:bg-amber-500 disabled:bg-gray-800 disabled:text-gray-500 text-black text-xs font-black tracking-widest uppercase py-4 transition-colors rounded-none"
                            >
                                {isSubmitting ? 'PLACING ORDER...' : currentT.placeOrder}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
