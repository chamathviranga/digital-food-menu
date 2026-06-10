import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, router } from '@inertiajs/react';

export default function Index({ products = [], categories = [] }) {
    const [activeTab, setActiveTab] = useState('products');
    const [editingProduct, setEditingProduct] = useState(null);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [categoryFilter, setCategoryFilter] = useState('all');

    // Category form state
    const [editingCategory, setEditingCategory] = useState(null);
    const [isCategoryFormOpen, setIsCategoryFormOpen] = useState(false);

    // Inertia product form hook
    const { data, setData, post, reset, errors, processing, transform } = useForm({
        name_en: '',
        name_si: '',
        name_ta: '',
        description_en: '',
        description_si: '',
        description_ta: '',
        price: '',
        category_id: categories.length > 0 ? categories[0].id : '',
        image: null,
        is_active: true,
    });

    // Inertia category form hook
    const categoryForm = useForm({
        name_en: '',
        name_si: '',
        name_ta: '',
        type: 'food',
        sort_order: '0',
    });

    // Handle Category Filter on products
    const filteredProducts = products.filter(product => {
        if (categoryFilter === 'all') return true;
        return product.category?.type === categoryFilter;
    });

    // Reset and open product form
    const handleCreateClick = () => {
        reset();
        if (categories.length > 0) {
            setData('category_id', categories[0].id);
        }
        setEditingProduct(null);
        setIsFormOpen(true);
    };

    // Populate and open product form
    const handleEditClick = (product) => {
        setEditingProduct(product);
        setData({
            name_en: product.name_en || '',
            name_si: product.name_si || '',
            name_ta: product.name_ta || '',
            description_en: product.description_en || '',
            description_si: product.description_si || '',
            description_ta: product.description_ta || '',
            price: product.price || '',
            category_id: product.category_id || (categories.length > 0 ? categories[0].id : ''),
            image: null,
            is_active: product.is_active,
        });
        setIsFormOpen(true);
    };

    // Close product form panel
    const handleCancelClick = () => {
        setIsFormOpen(false);
        setEditingProduct(null);
        reset();
    };

    // Delete product
    const handleDeleteProduct = (productId) => {
        if (!confirm('Are you sure you want to delete this product? This action cannot be undone.')) {
            return;
        }
        router.delete(route('products.destroy', productId));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingProduct) {
            transform((data) => ({
                ...data,
                _method: 'PUT'
            }));
            post(route('products.update', editingProduct.id), {
                forceFormData: true,
                onSuccess: () => handleCancelClick(),
            });
        } else {
            transform((data) => {
                const { _method, ...rest } = data;
                return rest;
            });
            post(route('products.store'), {
                forceFormData: true,
                onSuccess: () => handleCancelClick(),
            });
        }
    };

    // Reset and open category form
    const handleCreateCategoryClick = () => {
        categoryForm.reset();
        setEditingCategory(null);
        setIsCategoryFormOpen(true);
    };

    // Populate and open category form
    const handleEditCategoryClick = (category) => {
        setEditingCategory(category);
        categoryForm.setData({
            name_en: category.name_en || '',
            name_si: category.name_si || '',
            name_ta: category.name_ta || '',
            type: category.type || 'food',
            sort_order: String(category.sort_order ?? 0),
        });
        setIsCategoryFormOpen(true);
    };

    // Close category form panel
    const handleCancelCategoryClick = () => {
        setIsCategoryFormOpen(false);
        setEditingCategory(null);
        categoryForm.reset();
    };

    // Delete category
    const handleDeleteCategory = (categoryId) => {
        if (!confirm('Are you sure you want to delete this category? Products in this category will have their category unlinked.')) {
            return;
        }
        router.delete(route('categories.destroy', categoryId));
    };

    // Submit category form
    const handleCategorySubmit = (e) => {
        e.preventDefault();
        if (editingCategory) {
            categoryForm.put(route('categories.update', editingCategory.id), {
                onSuccess: () => handleCancelCategoryClick(),
            });
        } else {
            categoryForm.post(route('categories.store'), {
                onSuccess: () => handleCancelCategoryClick(),
            });
        }
    };

    return (
        <AuthenticatedLayout header="MANAGE MENU & CATEGORIES">
            <Head title="Products & Categories" />

            {/* Navigation Tabs */}
            <div className="flex border-b border-[#2C2C2C] mb-6 space-x-8">
                <button
                    onClick={() => {
                        setActiveTab('products');
                        handleCancelCategoryClick();
                    }}
                    className={`pb-4 text-[10px] font-black tracking-widest uppercase transition-all rounded-none border-b-2 ${
                        activeTab === 'products'
                            ? 'border-indigo-600 text-white font-bold'
                            : 'border-transparent text-gray-400 hover:text-white'
                    }`}
                >
                    PRODUCTS
                </button>
                <button
                    onClick={() => {
                        setActiveTab('categories');
                        handleCancelClick();
                    }}
                    className={`pb-4 text-[10px] font-black tracking-widest uppercase transition-all rounded-none border-b-2 ${
                        activeTab === 'categories'
                            ? 'border-indigo-600 text-white font-bold'
                            : 'border-transparent text-gray-400 hover:text-white'
                    }`}
                >
                    CATEGORIES
                </button>
            </div>

            {activeTab === 'products' ? (
                <div className="flex flex-col lg:flex-row gap-8 items-start">
                    
                    {/* Products List (Left Panel) */}
                    <div className={`w-full transition-all space-y-6 ${isFormOpen ? 'lg:w-7/12' : 'lg:w-full'}`}>
                        
                        {/* Toolbar */}
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                            
                            {/* Category filter tabs */}
                            <div className="grid grid-cols-4 gap-0 border border-[#2C2C2C] bg-[#1E1E1E] p-1 w-full sm:w-auto">
                                {['all', 'food', 'beverage', 'promotion'].map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => setCategoryFilter(cat)}
                                        className={`px-4 py-2 text-[9px] font-black tracking-widest uppercase transition-all rounded-none ${
                                            categoryFilter === cat 
                                                ? 'bg-indigo-600 text-white' 
                                                : 'text-gray-400 hover:text-white hover:bg-[#252525]'
                                        }`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>

                            {/* Add product button */}
                            {!isFormOpen && (
                                <button
                                    onClick={handleCreateClick}
                                    className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-bold tracking-widest uppercase py-3 px-6 transition-colors rounded-none"
                                >
                                    ADD NEW PRODUCT
                                </button>
                            )}
                        </div>

                        {/* Products Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {filteredProducts.length > 0 ? (
                                filteredProducts.map(product => (
                                    <div key={product.id} className="bg-[#1E1E1E] border border-[#2C2C2C] p-4 flex space-x-4 items-start hover:border-indigo-500/30 transition-all">
                                        
                                        {/* Product Image */}
                                        <div className="w-16 h-16 bg-[#121212] border border-[#2C2C2C] flex-shrink-0 relative overflow-hidden flex items-center justify-center">
                                            {product.image_path ? (
                                                <img src={product.image_path} alt={product.name_en} className="w-full h-full object-cover" />
                                            ) : (
                                                <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                                </svg>
                                            )}
                                        </div>

                                        {/* Details */}
                                        <div className="flex-1 min-w-0 space-y-1">
                                            <div className="flex justify-between items-start">
                                                <span className="font-mono text-[8px] text-[#f2b93b] uppercase tracking-widest bg-amber-950/20 border border-amber-900/30 px-2 py-0.5">
                                                    {product.category ? product.category.name_en : 'NO CATEGORY'} ({product.category?.type})
                                                </span>
                                                <span className={`text-[8px] font-bold tracking-widest uppercase px-1.5 py-0.5 ${
                                                    product.is_active 
                                                        ? 'text-green-400 border-green-500/30 bg-green-950/10 border' 
                                                        : 'text-red-400 border-red-500/30 bg-red-950/10 border'
                                                }`}>
                                                    {product.is_active ? 'ACTIVE' : 'INACTIVE'}
                                                </span>
                                            </div>

                                            <h3 className="text-xs font-bold uppercase tracking-wider text-white truncate pt-1">
                                                {product.name_en}
                                            </h3>
                                            
                                            {/* Localized Name Previews if present */}
                                            {(product.name_si || product.name_ta) && (
                                                <div className="text-[9px] text-gray-500 font-mono space-y-0.5">
                                                    {product.name_si && <div>SI: {product.name_si}</div>}
                                                    {product.name_ta && <div>TA: {product.name_ta}</div>}
                                                </div>
                                            )}

                                            <div className="pt-2 flex justify-between items-center border-t border-[#2C2C2C]/50 mt-2">
                                                <span className="font-mono text-xs font-black text-indigo-400">
                                                    LKR {parseFloat(product.price).toFixed(2)}
                                                </span>

                                                <div className="flex space-x-2">
                                                    <button
                                                        onClick={() => handleEditClick(product)}
                                                        className="border border-[#2C2C2C] hover:border-indigo-500 text-white text-[9px] font-bold tracking-widest uppercase px-2.5 py-1 transition-colors rounded-none"
                                                    >
                                                        EDIT
                                                    </button>
                                                    <button
                                                        onClick={() => handleDeleteProduct(product.id)}
                                                        className="border border-[#2C2C2C] hover:border-red-500 text-red-400 text-[9px] font-bold tracking-widest uppercase px-2.5 py-1 transition-colors rounded-none"
                                                    >
                                                        DEL
                                                    </button>
                                                </div>
                                            </div>
                                        </div>

                                    </div>
                                ))
                            ) : (
                                <div className="col-span-full bg-[#1E1E1E] border border-[#2C2C2C] p-12 text-center text-gray-500 font-mono text-[10px] uppercase tracking-widest">
                                    No products found
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Create/Edit Editor Form Panel (Right Panel) */}
                    {isFormOpen && (
                        <div className="w-full lg:w-5/12 bg-[#1E1E1E] border border-[#2C2C2C] p-6 space-y-6 sticky top-20">
                            <div className="flex justify-between items-center border-b border-[#2C2C2C] pb-3">
                                <h2 className="text-xs font-black tracking-widest uppercase text-white">
                                    {editingProduct ? 'EDIT PRODUCT' : 'NEW PRODUCT'}
                                </h2>
                                <button
                                    onClick={handleCancelClick}
                                    className="font-mono text-[9px] text-gray-500 hover:text-white uppercase tracking-widest font-bold"
                                >
                                    CLOSE
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                
                                {/* Category & Price */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-[9px] text-gray-500 uppercase tracking-widest block font-bold font-mono">
                                            ASSIGN CATEGORY
                                        </label>
                                        <select
                                            value={data.category_id}
                                            onChange={e => setData('category_id', e.target.value)}
                                            className="block w-full bg-[#121212] border border-[#2C2C2C] text-white rounded-none focus:border-indigo-500 focus:ring-0 text-xs py-3 px-4 uppercase"
                                            required
                                        >
                                            {categories.map(cat => (
                                                <option key={cat.id} value={cat.id}>
                                                    {cat.name_en} ({cat.type})
                                                </option>
                                            ))}
                                        </select>
                                        {errors.category_id && <p className="text-red-400 text-[9px] tracking-wider">{errors.category_id}</p>}
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[9px] text-gray-500 uppercase tracking-widest block font-bold font-mono">
                                            PRICE (LKR)
                                        </label>
                                        <input
                                            type="number"
                                            step="0.01"
                                            min="0"
                                            placeholder="0.00"
                                            value={data.price}
                                            onChange={e => setData('price', e.target.value)}
                                            className="block w-full bg-[#121212] border border-[#2C2C2C] text-white rounded-none focus:border-indigo-500 focus:ring-0 text-xs py-3 px-4 font-mono"
                                            required
                                        />
                                        {errors.price && <p className="text-red-400 text-[9px] tracking-wider">{errors.price}</p>}
                                    </div>
                                </div>

                                {/* Name Fields (Multilingual) */}
                                <div className="space-y-3 bg-[#171717] border border-[#2C2C2C] p-4">
                                    <span className="text-[9px] text-gray-400 font-mono tracking-widest font-black uppercase block">
                                        NAMES
                                    </span>
                                    <div className="space-y-1.5">
                                        <label className="text-[8px] text-gray-500 uppercase tracking-widest block font-bold font-mono">
                                            ENGLISH NAME
                                        </label>
                                        <input
                                            type="text"
                                            value={data.name_en}
                                            onChange={e => setData('name_en', e.target.value)}
                                            className="block w-full bg-[#121212] border border-[#2C2C2C] text-white rounded-none focus:border-indigo-500 focus:ring-0 text-xs py-2 px-3"
                                            required
                                        />
                                        {errors.name_en && <p className="text-red-400 text-[9px] tracking-wider">{errors.name_en}</p>}
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[8px] text-gray-500 uppercase tracking-widest block font-bold font-mono">
                                            SINHALA NAME (කෑමෙහි නම)
                                        </label>
                                        <input
                                            type="text"
                                            value={data.name_si}
                                            onChange={e => setData('name_si', e.target.value)}
                                            className="block w-full bg-[#121212] border border-[#2C2C2C] text-white rounded-none focus:border-indigo-500 focus:ring-0 text-xs py-2 px-3"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[8px] text-gray-500 uppercase tracking-widest block font-bold font-mono">
                                            TAMIL NAME (உணவின் பெயர்)
                                        </label>
                                        <input
                                            type="text"
                                            value={data.name_ta}
                                            onChange={e => setData('name_ta', e.target.value)}
                                            className="block w-full bg-[#121212] border border-[#2C2C2C] text-white rounded-none focus:border-indigo-500 focus:ring-0 text-xs py-2 px-3"
                                        />
                                    </div>
                                </div>

                                {/* Description Fields (Multilingual) */}
                                <div className="space-y-3 bg-[#171717] border border-[#2C2C2C] p-4">
                                    <span className="text-[9px] text-gray-400 font-mono tracking-widest font-black uppercase block">
                                        DESCRIPTIONS
                                    </span>
                                    <div className="space-y-1.5">
                                        <label className="text-[8px] text-gray-500 uppercase tracking-widest block font-bold font-mono">
                                            ENGLISH DESCRIPTION
                                        </label>
                                        <textarea
                                            rows="2"
                                            value={data.description_en}
                                            onChange={e => setData('description_en', e.target.value)}
                                            className="block w-full bg-[#121212] border border-[#2C2C2C] text-white rounded-none focus:border-indigo-500 focus:ring-0 text-xs py-2.5 px-3 resize-none"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[8px] text-gray-500 uppercase tracking-widest block font-bold font-mono">
                                            SINHALA DESCRIPTION (විස්තරය)
                                        </label>
                                        <textarea
                                            rows="2"
                                            value={data.description_si}
                                            onChange={e => setData('description_si', e.target.value)}
                                            className="block w-full bg-[#121212] border border-[#2C2C2C] text-white rounded-none focus:border-indigo-500 focus:ring-0 text-xs py-2.5 px-3 resize-none"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[8px] text-gray-500 uppercase tracking-widest block font-bold font-mono">
                                            TAMIL DESCRIPTION (விளக்கம்)
                                        </label>
                                        <textarea
                                            rows="2"
                                            value={data.description_ta}
                                            onChange={e => setData('description_ta', e.target.value)}
                                            className="block w-full bg-[#121212] border border-[#2C2C2C] text-white rounded-none focus:border-indigo-500 focus:ring-0 text-xs py-2.5 px-3 resize-none"
                                        />
                                    </div>
                                </div>

                                {/* Image Upload */}
                                <div className="space-y-1.5">
                                    <label className="text-[9px] text-gray-500 uppercase tracking-widest block font-bold font-mono">
                                        PRODUCT IMAGE
                                    </label>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={e => setData('image', e.target.files[0])}
                                        className="block w-full text-xs text-gray-400 file:mr-4 file:py-2.5 file:px-4 file:rounded-none file:border file:border-[#2C2C2C] file:text-[9px] file:font-black file:tracking-widest file:uppercase file:bg-[#121212] file:text-white hover:file:border-indigo-500 file:cursor-pointer"
                                    />
                                    {errors.image && <p className="text-red-400 text-[9px] tracking-wider">{errors.image}</p>}
                                </div>

                                {/* Availability Toggle */}
                                <div className="flex items-center space-x-3 bg-[#171717] border border-[#2C2C2C] p-3">
                                    <input
                                        type="checkbox"
                                        id="is_active"
                                        checked={data.is_active}
                                        onChange={e => setData('is_active', e.target.checked)}
                                        className="bg-[#121212] border-[#2C2C2C] rounded-none text-indigo-600 focus:ring-0 focus:ring-offset-0 w-4 h-4"
                                    />
                                    <label htmlFor="is_active" className="text-[10px] text-gray-300 uppercase tracking-widest font-mono font-bold select-none cursor-pointer">
                                        PRODUCT AVAILABLE FOR ORDER
                                    </label>
                                </div>

                                {/* Actions */}
                                <div className="flex space-x-3 pt-2">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="flex-1 bg-indigo-600 hover:bg-indigo-500 disabled:bg-gray-800 disabled:text-gray-500 text-white text-xs font-bold tracking-widest uppercase py-3.5 transition-colors rounded-none"
                                    >
                                        {editingProduct ? 'UPDATE PRODUCT' : 'CREATE PRODUCT'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleCancelClick}
                                        className="border border-[#2C2C2C] hover:border-indigo-500 bg-[#1E1E1E] hover:bg-[#252525] text-white text-xs font-bold tracking-widest uppercase py-3.5 px-6 transition-colors rounded-none"
                                    >
                                        CANCEL
                                    </button>
                                </div>

                            </form>
                        </div>
                    )}
                </div>
            ) : (
                /* Categories Tab View */
                <div className="flex flex-col lg:flex-row gap-8 items-start animate-fade-in">
                    
                    {/* Categories List (Left Panel) */}
                    <div className={`w-full transition-all space-y-6 ${isCategoryFormOpen ? 'lg:w-7/12' : 'lg:w-full'}`}>
                        
                        <div className="flex justify-between items-center">
                            <h2 className="text-xs font-black tracking-widest uppercase text-gray-400 font-mono">
                                ACTIVE CATEGORIES
                            </h2>
                            {!isCategoryFormOpen && (
                                <button
                                    onClick={handleCreateCategoryClick}
                                    className="bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-bold tracking-widest uppercase py-3 px-6 transition-colors rounded-none"
                                >
                                    ADD NEW CATEGORY
                                </button>
                            )}
                        </div>

                        <div className="bg-[#1E1E1E] border border-[#2C2C2C] overflow-hidden">
                            <table className="min-w-full divide-y divide-[#2C2C2C] text-left">
                                <thead className="bg-[#121212]">
                                    <tr>
                                        <th scope="col" className="px-6 py-4 text-[9px] font-black tracking-widest uppercase text-gray-400 font-mono">
                                            Category Names
                                        </th>
                                        <th scope="col" className="px-6 py-4 text-[9px] font-black tracking-widest uppercase text-gray-400 font-mono">
                                            Type
                                        </th>
                                        <th scope="col" className="px-6 py-4 text-[9px] font-black tracking-widest uppercase text-gray-400 font-mono">
                                            Sort Order
                                        </th>
                                        <th scope="col" className="relative px-6 py-4">
                                            <span className="sr-only">Actions</span>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#2C2C2C] bg-[#1E1E1E]">
                                    {categories.length > 0 ? (
                                        categories.map(category => (
                                            <tr key={category.id} className="hover:bg-[#252525] transition-colors">
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="text-xs font-bold text-white uppercase">{category.name_en}</div>
                                                    <div className="text-[9px] text-gray-500 font-mono space-x-2">
                                                        {category.name_si && <span>SI: {category.name_si}</span>}
                                                        {category.name_ta && <span>TA: {category.name_ta}</span>}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className="inline-flex text-[9px] font-bold tracking-widest uppercase bg-indigo-950/30 text-indigo-400 border border-indigo-900/40 px-2 py-0.5">
                                                        {category.type}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-xs font-mono text-gray-400">
                                                    {category.sort_order}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right text-xs font-medium space-x-3">
                                                    <button
                                                        onClick={() => handleEditCategoryClick(category)}
                                                        className="text-white hover:text-indigo-400 text-[9px] font-bold tracking-widest uppercase transition-colors"
                                                    >
                                                        EDIT
                                                    </button>
                                                    <button
                                                        onClick={() => handleDeleteCategory(category.id)}
                                                        className="text-red-400 hover:text-red-300 text-[9px] font-bold tracking-widest uppercase transition-colors"
                                                    >
                                                        DELETE
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="4" className="px-6 py-12 text-center text-gray-500 font-mono text-[10px] uppercase tracking-widest">
                                                No categories configured
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                    </div>

                    {/* Category Creation / Edit panel */}
                    {isCategoryFormOpen && (
                        <div className="w-full lg:w-5/12 bg-[#1E1E1E] border border-[#2C2C2C] p-6 space-y-6 sticky top-20">
                            <div className="flex justify-between items-center border-b border-[#2C2C2C] pb-3">
                                <h2 className="text-xs font-black tracking-widest uppercase text-white">
                                    {editingCategory ? 'EDIT CATEGORY' : 'NEW CATEGORY'}
                                </h2>
                                <button
                                    onClick={handleCancelCategoryClick}
                                    className="font-mono text-[9px] text-gray-500 hover:text-white uppercase tracking-widest font-bold"
                                >
                                    CLOSE
                                </button>
                            </div>

                            <form onSubmit={handleCategorySubmit} className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-[9px] text-gray-500 uppercase tracking-widest block font-bold font-mono">
                                            SECTION TYPE
                                        </label>
                                        <select
                                            value={categoryForm.data.type}
                                            onChange={e => categoryForm.setData('type', e.target.value)}
                                            className="block w-full bg-[#121212] border border-[#2C2C2C] text-white rounded-none focus:border-indigo-500 focus:ring-0 text-xs py-3 px-4 uppercase"
                                            required
                                        >
                                            <option value="food">Food</option>
                                            <option value="beverage">Beverage</option>
                                            <option value="promotion">Promotion</option>
                                        </select>
                                        {categoryForm.errors.type && <p className="text-red-400 text-[9px] tracking-wider">{categoryForm.errors.type}</p>}
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[9px] text-gray-500 uppercase tracking-widest block font-bold font-mono">
                                            SORT ORDER
                                        </label>
                                        <input
                                            type="number"
                                            min="0"
                                            value={categoryForm.data.sort_order}
                                            onChange={e => categoryForm.setData('sort_order', e.target.value)}
                                            className="block w-full bg-[#121212] border border-[#2C2C2C] text-white rounded-none focus:border-indigo-500 focus:ring-0 text-xs py-3 px-4 font-mono"
                                            required
                                        />
                                        {categoryForm.errors.sort_order && <p className="text-red-400 text-[9px] tracking-wider">{categoryForm.errors.sort_order}</p>}
                                    </div>
                                </div>

                                <div className="space-y-3 bg-[#171717] border border-[#2C2C2C] p-4">
                                    <span className="text-[9px] text-gray-400 font-mono tracking-widest font-black uppercase block">
                                        CATEGORY NAMES
                                    </span>
                                    <div className="space-y-1.5">
                                        <label className="text-[8px] text-gray-500 uppercase tracking-widest block font-bold font-mono">
                                            ENGLISH CATEGORY NAME
                                        </label>
                                        <input
                                            type="text"
                                            value={categoryForm.data.name_en}
                                            onChange={e => categoryForm.setData('name_en', e.target.value)}
                                            className="block w-full bg-[#121212] border border-[#2C2C2C] text-white rounded-none focus:border-indigo-500 focus:ring-0 text-xs py-2 px-3"
                                            required
                                        />
                                        {categoryForm.errors.name_en && <p className="text-red-400 text-[9px] tracking-wider">{categoryForm.errors.name_en}</p>}
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[8px] text-gray-500 uppercase tracking-widest block font-bold font-mono">
                                            SINHALA NAME (කණ්ඩයේ නම)
                                        </label>
                                        <input
                                            type="text"
                                            value={categoryForm.data.name_si}
                                            onChange={e => categoryForm.setData('name_si', e.target.value)}
                                            className="block w-full bg-[#121212] border border-[#2C2C2C] text-white rounded-none focus:border-indigo-500 focus:ring-0 text-xs py-2 px-3"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[8px] text-gray-500 uppercase tracking-widest block font-bold font-mono">
                                            TAMIL NAME (பிரிவு பெயர்)
                                        </label>
                                        <input
                                            type="text"
                                            value={categoryForm.data.name_ta}
                                            onChange={e => categoryForm.setData('name_ta', e.target.value)}
                                            className="block w-full bg-[#121212] border border-[#2C2C2C] text-white rounded-none focus:border-indigo-500 focus:ring-0 text-xs py-2 px-3"
                                        />
                                    </div>
                                </div>

                                <div className="flex space-x-3 pt-2">
                                    <button
                                        type="submit"
                                        disabled={categoryForm.processing}
                                        className="flex-1 bg-indigo-600 hover:bg-indigo-500 disabled:bg-gray-800 disabled:text-gray-500 text-white text-xs font-bold tracking-widest uppercase py-3.5 transition-colors rounded-none"
                                    >
                                        {editingCategory ? 'UPDATE CATEGORY' : 'CREATE CATEGORY'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleCancelCategoryClick}
                                        className="border border-[#2C2C2C] hover:border-indigo-500 bg-[#1E1E1E] hover:bg-[#252525] text-white text-xs font-bold tracking-widest uppercase py-3.5 px-6 transition-colors rounded-none"
                                    >
                                        CANCEL
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}
                </div>
            )}
        </AuthenticatedLayout>
    );
}
