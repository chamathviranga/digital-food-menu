import { useForm, Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Edit({ settings }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        shop_name_en: settings.shop_name_en || '',
        shop_name_si: settings.shop_name_si || '',
        shop_name_ta: settings.shop_name_ta || '',
        shop_logo: null,
        remove_logo: false,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('settings.update'), {
            forceFormData: true,
            onSuccess: () => {
                reset('shop_logo');
                setData('remove_logo', false);
            }
        });
    };

    return (
        <AuthenticatedLayout header="MANAGE SHOP SETTINGS">
            <Head title="Shop Settings" />

            <div className="max-w-3xl bg-[#1E1E1E] border border-[#2C2C2C] p-6 space-y-6">
                <div className="border-b border-[#2C2C2C] pb-3">
                    <h2 className="text-xs font-black tracking-widest uppercase text-white">
                        SHOP NAME & LOGO
                    </h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Multilingual Shop Name */}
                    <div className="space-y-4 bg-[#171717] border border-[#2C2C2C] p-4">
                        <span className="text-[9px] text-gray-400 font-mono tracking-widest font-black uppercase block">
                            SHOP NAME
                        </span>
                        
                        <div className="space-y-1.5">
                            <label className="text-[8px] text-gray-500 uppercase tracking-widest block font-bold font-mono">
                                ENGLISH NAME
                            </label>
                            <input
                                type="text"
                                value={data.shop_name_en}
                                onChange={e => setData('shop_name_en', e.target.value)}
                                className="block w-full bg-[#121212] border border-[#2C2C2C] text-white rounded-none focus:border-indigo-500 focus:ring-0 text-xs py-2 px-3"
                                required
                            />
                            {errors.shop_name_en && <p className="text-red-400 text-[9px] tracking-wider">{errors.shop_name_en}</p>}
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-[8px] text-gray-500 uppercase tracking-widest block font-bold font-mono">
                                SINHALA NAME (කඩයේ නම)
                            </label>
                            <input
                                type="text"
                                value={data.shop_name_si}
                                onChange={e => setData('shop_name_si', e.target.value)}
                                className="block w-full bg-[#121212] border border-[#2C2C2C] text-white rounded-none focus:border-indigo-500 focus:ring-0 text-xs py-2 px-3"
                            />
                            {errors.shop_name_si && <p className="text-red-400 text-[9px] tracking-wider">{errors.shop_name_si}</p>}
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-[8px] text-gray-500 uppercase tracking-widest block font-bold font-mono">
                                TAMIL NAME (கடையின் பெயர்)
                            </label>
                            <input
                                type="text"
                                value={data.shop_name_ta}
                                onChange={e => setData('shop_name_ta', e.target.value)}
                                className="block w-full bg-[#121212] border border-[#2C2C2C] text-white rounded-none focus:border-indigo-500 focus:ring-0 text-xs py-2 px-3"
                            />
                            {errors.shop_name_ta && <p className="text-red-400 text-[9px] tracking-wider">{errors.shop_name_ta}</p>}
                        </div>
                    </div>

                    {/* Logo Section */}
                    <div className="space-y-4 bg-[#171717] border border-[#2C2C2C] p-4">
                        <span className="text-[9px] text-gray-400 font-mono tracking-widest font-black uppercase block">
                            SHOP LOGO
                        </span>

                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                            {/* Current Logo Preview */}
                            <div className="w-24 h-24 bg-[#121212] border border-[#2C2C2C] flex items-center justify-center overflow-hidden flex-shrink-0">
                                {settings.shop_logo && !data.remove_logo ? (
                                    <img src={settings.shop_logo} alt="Shop Logo" className="w-full h-full object-contain" />
                                ) : (
                                    <span className="text-[9px] text-gray-600 font-mono tracking-widest uppercase">NO LOGO</span>
                                )}
                            </div>

                            <div className="flex-1 space-y-3 w-full">
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={e => {
                                        setData('shop_logo', e.target.files[0]);
                                        setData('remove_logo', false);
                                    }}
                                    className="block w-full text-xs text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-none file:border file:border-[#2C2C2C] file:text-[9px] file:font-black file:tracking-widest file:uppercase file:bg-[#121212] file:text-white hover:file:border-indigo-500 file:cursor-pointer"
                                />
                                {errors.shop_logo && <p className="text-red-400 text-[9px] tracking-wider">{errors.shop_logo}</p>}

                                {settings.shop_logo && (
                                    <div className="flex items-center space-x-2">
                                        <input
                                            type="checkbox"
                                            id="remove_logo"
                                            checked={data.remove_logo}
                                            onChange={e => {
                                                setData('remove_logo', e.target.checked);
                                                if (e.target.checked) setData('shop_logo', null);
                                            }}
                                            className="bg-[#121212] border-[#2C2C2C] rounded-none text-red-600 focus:ring-0 focus:ring-offset-0 w-4 h-4"
                                        />
                                        <label htmlFor="remove_logo" className="text-[10px] text-red-400 uppercase tracking-widest font-mono font-bold select-none cursor-pointer">
                                            REMOVE CURRENT LOGO
                                        </label>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex space-x-3 pt-2">
                        <button
                            type="submit"
                            disabled={processing}
                            className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-gray-800 disabled:text-gray-500 text-white text-xs font-bold tracking-widest uppercase py-3.5 px-8 transition-colors rounded-none"
                        >
                            SAVE CHANGES
                        </button>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
