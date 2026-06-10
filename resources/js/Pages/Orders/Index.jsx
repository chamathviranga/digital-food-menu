import { useEffect, useState, useRef } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';

export default function Index({ orders = [] }) {
    const [activeTab, setActiveTab] = useState('pending');
    const [newOrderAlert, setNewOrderAlert] = useState(null);
    const [soundEnabled, setSoundEnabled] = useState(() => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('order_sound_enabled') === 'true';
        }
        return false;
    });
    const [confirmingCancelId, setConfirmingCancelId] = useState(null);
    const alarmIntervalRef = useRef(null);

    // Play professional buzzer alarm tone
    const playNotificationSound = (isLoud = false) => {
        try {
            const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            const playTone = (freq, duration, startTime) => {
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                
                // Triangle wave is louder and clearer for buzzer alarms
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(freq, startTime);
                
                const maxVolume = isLoud ? 0.6 : 0.15;
                gain.gain.setValueAtTime(0, startTime);
                gain.gain.linearRampToValueAtTime(maxVolume, startTime + 0.02);
                gain.gain.linearRampToValueAtTime(maxVolume, startTime + duration - 0.02);
                gain.gain.linearRampToValueAtTime(0.0001, startTime + duration);
                
                osc.start(startTime);
                osc.stop(startTime + duration);
            };
            const now = audioCtx.currentTime;
            // High-pitched rapid double beep alarm
            playTone(880, 0.15, now);
            playTone(880, 0.15, now + 0.25);
            
            localStorage.setItem('order_sound_enabled', 'true');
            setSoundEnabled(true);
        } catch (e) {
            console.error('AudioContext sound failed:', e);
        }
    };

    const startAlarm = () => {
        stopAlarm();
        playNotificationSound(true);
        alarmIntervalRef.current = setInterval(() => {
            playNotificationSound(true);
        }, 1500);
    };

    const stopAlarm = () => {
        if (alarmIntervalRef.current) {
            clearInterval(alarmIntervalRef.current);
            alarmIntervalRef.current = null;
        }
    };

    // Auto-polling orders every 10 seconds to keep dashboard live
    useEffect(() => {
        const interval = setInterval(() => {
            router.reload({ 
                only: ['orders'],
                preserveScroll: true 
            });
        }, 10000);

        return () => clearInterval(interval);
    }, []);

    // Stop alarm when alert is dismissed or viewed
    useEffect(() => {
        if (!newOrderAlert) {
            stopAlarm();
        }
    }, [newOrderAlert]);

    // Cleanup alarm on component unmount
    useEffect(() => {
        return () => stopAlarm();
    }, []);

    // Auto-unlock audio context on any user gesture if previously enabled
    useEffect(() => {
        const hasPermission = localStorage.getItem('order_sound_enabled') === 'true';
        if (!hasPermission) return;

        const attemptUnlock = () => {
            try {
                const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
                if (audioCtx.state === 'suspended') {
                    audioCtx.resume().then(() => {
                        if (audioCtx.state === 'running') {
                            setSoundEnabled(true);
                            cleanup();
                        }
                    });
                } else {
                    setSoundEnabled(true);
                    cleanup();
                }
            } catch (e) {
                console.error('Auto-unlock failed:', e);
            }
        };

        const cleanup = () => {
            window.removeEventListener('click', attemptUnlock);
            window.removeEventListener('keydown', attemptUnlock);
            window.removeEventListener('mousedown', attemptUnlock);
            window.removeEventListener('touchstart', attemptUnlock);
        };

        // Try immediately in case it's already allowed
        attemptUnlock();

        window.addEventListener('click', attemptUnlock);
        window.addEventListener('keydown', attemptUnlock);
        window.addEventListener('mousedown', attemptUnlock);
        window.addEventListener('touchstart', attemptUnlock);

        return cleanup;
    }, []);

    // Listen to real-time order placements via Echo
    useEffect(() => {
        if (typeof window !== 'undefined' && window.Echo) {
            const channel = window.Echo.channel('orders')
                .listen('.order.placed', (e) => {
                    setNewOrderAlert(e.order);
                    startAlarm();
                    router.reload({ 
                        only: ['orders'],
                        preserveScroll: true 
                    });
                });

            return () => {
                channel.stopListening('.order.placed');
                stopAlarm();
            };
        }
    }, []);

    // Filter orders by active status tab
    const filteredOrders = orders.filter(order => {
        if (activeTab === 'all') return true;
        return order.status === activeTab;
    });

    // Update Order Status
    const handleUpdateStatus = (orderId, newStatus) => {
        router.patch(route('orders.update-status', orderId), {
            status: newStatus
        }, {
            preserveScroll: true
        });
    };

    // Helper to format date
    const formatDate = (dateStr) => {
        const d = new Date(dateStr);
        return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' ' + d.toLocaleDateString();
    };

    // Helper for status badge styling
    const getStatusBadgeClass = (status) => {
        switch (status) {
            case 'pending':
                return 'text-yellow-400 border-yellow-500/30 bg-yellow-950/10 border';
            case 'preparing':
                return 'text-indigo-400 border-indigo-500/30 bg-indigo-950/10 border';
            case 'completed':
                return 'text-green-400 border-green-500/30 bg-green-950/10 border';
            case 'cancelled':
                return 'text-red-400 border-red-500/30 bg-red-950/10 border';
            default:
                return 'text-gray-400 border-gray-500/30 bg-gray-950/10 border';
        }
    };

    return (
        <AuthenticatedLayout 
            header={
                <div className="flex items-center space-x-4">
                    <span>ORDERS DASHBOARD</span>
                    <button 
                        onClick={() => {
                            if (soundEnabled) {
                                localStorage.removeItem('order_sound_enabled');
                                setSoundEnabled(false);
                                stopAlarm();
                            } else {
                                playNotificationSound();
                            }
                        }}
                        className={`text-[8px] font-bold tracking-widest uppercase px-2.5 py-1 transition-colors font-mono ${
                            soundEnabled 
                                ? 'bg-green-950/30 text-green-400 border border-green-900/40 hover:bg-green-950/50' 
                                : 'bg-red-950/30 text-red-400 border border-red-900/40 animate-pulse hover:bg-red-950/50'
                        }`}
                    >
                        {soundEnabled ? '🔊 Sound Active (Click to Mute)' : '🔇 Click to Enable Sound'}
                    </button>
                </div>
            }
        >
            <Head title="Orders" />

            {/* Real-time Order Alert Toast */}
            {newOrderAlert && (
                <div className="fixed bottom-6 right-6 z-50 bg-[#1E1E1E] border border-indigo-600 p-4 shadow-2xl max-w-sm animate-fade-in font-mono">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] text-indigo-400 uppercase tracking-widest font-black">
                            🔔 New Order Placed!
                        </span>
                    </div>
                    <p className="text-xs text-white font-bold uppercase mb-1">
                        Table: <span className="text-indigo-400">{newOrderAlert.table_number}</span>
                    </p>
                    <p className="text-[10px] text-gray-400 mb-3 uppercase">
                        Total: LKR {parseFloat(newOrderAlert.total_price).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                    <button 
                        onClick={() => {
                            setNewOrderAlert(null);
                            setActiveTab('pending');
                        }}
                        className="w-full bg-indigo-600 hover:bg-indigo-500 text-white text-[9px] font-bold tracking-widest uppercase py-2.5 transition-colors rounded-none"
                    >
                        VIEW PENDING ORDERS
                    </button>
                </div>
            )}

            <div className="space-y-6">
                
                {/* Tabs */}
                <div className="grid grid-cols-5 gap-0 border border-[#2C2C2C] bg-[#1E1E1E] p-1 max-w-2xl">
                    {['pending', 'preparing', 'completed', 'cancelled', 'all'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`text-center py-2.5 text-[10px] font-black tracking-widest uppercase transition-all rounded-none ${
                                activeTab === tab 
                                    ? 'bg-indigo-600 text-white' 
                                    : 'text-gray-400 hover:text-white hover:bg-[#252525]'
                            }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Orders Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredOrders.length > 0 ? (
                        filteredOrders.map(order => (
                            <div key={order.id} className="bg-[#1E1E1E] border border-[#2C2C2C] flex flex-col justify-between hover:border-[#444] transition-all">
                                
                                {/* Order Header */}
                                <div className="p-4 border-b border-[#2C2C2C] flex justify-between items-start bg-[#161616]">
                                    <div>
                                        <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono font-bold block">
                                            ORDER ID
                                        </span>
                                        <span className="font-mono text-xs font-bold text-white">
                                            #{String(order.id).padStart(5, '0')}
                                        </span>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono font-bold block">
                                            TABLE
                                        </span>
                                        <span className="font-mono text-xs font-bold text-indigo-400">
                                            {order.table_number}
                                        </span>
                                    </div>
                                </div>

                                {/* Order Content */}
                                <div className="p-4 flex-1 space-y-4">
                                    <div className="space-y-2">
                                        {order.items.map(item => (
                                            <div key={item.id} className="flex justify-between items-center text-xs font-mono">
                                                <span className="text-gray-300 truncate pr-2">
                                                    {item.product_name_en} {item.product_name_si && <span className="text-gray-500 text-[10px]">({item.product_name_si})</span>}
                                                </span>
                                                <span className="text-white font-bold flex-shrink-0">
                                                    x{item.quantity}
                                                </span>
                                            </div>
                                        ))}
                                    </div>

                                    {order.notes && (
                                        <div className="bg-[#121212] border border-yellow-500/20 p-2.5">
                                            <span className="text-[8px] text-yellow-500 uppercase tracking-widest block font-bold font-mono">
                                                INSTRUCTIONS
                                            </span>
                                            <p className="text-[10px] text-gray-400 italic">
                                                "{order.notes}"
                                            </p>
                                        </div>
                                    )}

                                    <div className="flex justify-between items-center border-t border-[#2C2C2C] pt-3">
                                        <div>
                                            <span className="text-[8px] text-gray-500 uppercase tracking-widest block font-bold font-mono">
                                                RECEIVED
                                            </span>
                                            <span className="text-[9px] font-mono text-gray-400">
                                                {formatDate(order.created_at)}
                                            </span>
                                        </div>
                                        <div className="text-right">
                                            <span className="text-[8px] text-gray-500 uppercase tracking-widest block font-bold font-mono">
                                                TOTAL
                                            </span>
                                            <span className="font-black text-sm text-white font-mono">
                                                LKR {parseFloat(order.total_price).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Order Actions */}
                                <div className="border-t border-[#2C2C2C] p-4 bg-[#181818] flex items-center justify-between">
                                    <div>
                                        <span className={`text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 ${getStatusBadgeClass(order.status)}`}>
                                            {order.status}
                                        </span>
                                    </div>

                                    <div className="flex space-x-2">
                                        {order.status === 'pending' && (
                                            <>
                                                <button
                                                    onClick={() => handleUpdateStatus(order.id, 'preparing')}
                                                    className="bg-indigo-600 hover:bg-indigo-500 text-white text-[9px] font-bold tracking-widest uppercase px-3 py-1.5 transition-colors rounded-none"
                                                >
                                                    PREPARE
                                                </button>
                                                {confirmingCancelId === order.id ? (
                                                    <div className="flex items-center space-x-1 animate-fade-in">
                                                        <button
                                                            onClick={() => {
                                                                setConfirmingCancelId(null);
                                                                handleUpdateStatus(order.id, 'cancelled');
                                                            }}
                                                            className="bg-red-600 hover:bg-red-500 text-white text-[9px] font-bold tracking-widest uppercase px-2.5 py-1.5 transition-colors rounded-none"
                                                        >
                                                            CONFIRM CANCEL
                                                        </button>
                                                        <button
                                                            onClick={() => setConfirmingCancelId(null)}
                                                            className="border border-[#2C2C2C] hover:border-gray-500 text-gray-400 hover:text-white text-[9px] font-bold tracking-widest uppercase px-2 py-1.5 transition-colors rounded-none"
                                                        >
                                                            ✕
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <button
                                                        onClick={() => setConfirmingCancelId(order.id)}
                                                        className="border border-[#2C2C2C] hover:border-red-500/30 hover:bg-red-950/10 hover:text-red-400 text-white text-[9px] font-bold tracking-widest uppercase px-3 py-1.5 transition-colors rounded-none"
                                                    >
                                                        CANCEL
                                                    </button>
                                                )}
                                            </>
                                        )}

                                        {order.status === 'preparing' && (
                                            <>
                                                <button
                                                    onClick={() => handleUpdateStatus(order.id, 'completed')}
                                                    className="bg-green-600 hover:bg-green-500 text-white text-[9px] font-bold tracking-widest uppercase px-3 py-1.5 transition-colors rounded-none"
                                                >
                                                    COMPLETE
                                                </button>
                                                {confirmingCancelId === order.id ? (
                                                    <div className="flex items-center space-x-1 animate-fade-in">
                                                        <button
                                                            onClick={() => {
                                                                setConfirmingCancelId(null);
                                                                handleUpdateStatus(order.id, 'cancelled');
                                                            }}
                                                            className="bg-red-600 hover:bg-red-500 text-white text-[9px] font-bold tracking-widest uppercase px-2.5 py-1.5 transition-colors rounded-none"
                                                        >
                                                            CONFIRM CANCEL
                                                        </button>
                                                        <button
                                                            onClick={() => setConfirmingCancelId(null)}
                                                            className="border border-[#2C2C2C] hover:border-gray-500 text-gray-400 hover:text-white text-[9px] font-bold tracking-widest uppercase px-2 py-1.5 transition-colors rounded-none"
                                                        >
                                                            ✕
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <button
                                                        onClick={() => setConfirmingCancelId(order.id)}
                                                        className="border border-[#2C2C2C] hover:border-red-500/30 hover:bg-red-950/10 hover:text-red-400 text-white text-[9px] font-bold tracking-widest uppercase px-3 py-1.5 transition-colors rounded-none"
                                                    >
                                                        CANCEL
                                                    </button>
                                                )}
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full bg-[#1E1E1E] border border-[#2C2C2C] p-12 text-center text-gray-500 font-mono text-[10px] uppercase tracking-widest">
                            No orders found under {activeTab}
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
