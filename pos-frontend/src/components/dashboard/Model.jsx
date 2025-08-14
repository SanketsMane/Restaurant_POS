import React, {useState, useEffect} from 'react';
import {motion} from 'framer-motion';
import {IoMdClose} from "react-icons/io";
import {useMutation, useQuery} from "@tanstack/react-query";
import {addTable, createCategory, createDish, getCategories} from "../../https/index.js";
import {enqueueSnackbar} from "notistack";

function Model({modalType, setIsModalOpen}) {

    const [formData, setFormData] = useState({})

    // Initialize form data based on modal type
    useEffect(() => {
        switch(modalType) {
            case 'table':
                setFormData({ tableNo: "", seats: "" });
                break;
            case 'category':
                setFormData({ name: "", description: "", icon: "" });
                break;
            case 'dish':
                setFormData({ 
                    name: "", 
                    description: "", 
                    price: "", 
                    categoryId: "", 
                    image: "", 
                    vegetarian: false 
                });
                break;
            default:
                setFormData({});
        }
    }, [modalType]);

    // Fetch categories for dish modal
    const { data: categoriesData } = useQuery({
        queryKey: ['categories'],
        queryFn: getCategories,
        enabled: modalType === 'dish'
    });

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev, 
            [name]: type === 'checkbox' ? checked : value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Submitting:', formData);
        
        if (modalType === 'table') {
            tableMutation.mutate(formData);
        } else if (modalType === 'category') {
            categoryMutation.mutate(formData);
        } else if (modalType === 'dish') {
            dishMutation.mutate(formData);
        }
    }

    const handleCloseModal = () => {
        setIsModalOpen(false)
    }

    // Table mutation
    const tableMutation = useMutation({
        mutationFn: (reqData) => addTable(reqData),
        onSuccess: (data) => {
            setIsModalOpen(false);
            enqueueSnackbar(data.data.message || "Table added successfully!", { variant: "success"})
            console.log(data)
        },
        onError: (error) => {
            const message = error.response?.data?.message || "Failed to add table";
            enqueueSnackbar(message, { variant: "error"})
            console.log(error);
        }
    });

    // Category mutation
    const categoryMutation = useMutation({
        mutationFn: (reqData) => createCategory(reqData),
        onSuccess: (data) => {
            setIsModalOpen(false);
            enqueueSnackbar(data.data.message || "Category added successfully!", { variant: "success"})
            console.log(data)
        },
        onError: (error) => {
            const message = error.response?.data?.message || "Failed to add category";
            enqueueSnackbar(message, { variant: "error"})
            console.log(error);
        }
    });

    // Dish mutation
    const dishMutation = useMutation({
        mutationFn: (reqData) => createDish(reqData),
        onSuccess: (data) => {
            setIsModalOpen(false);
            enqueueSnackbar(data.data.message || "Dish added successfully!", { variant: "success"})
            console.log(data)
        },
        onError: (error) => {
            const message = error.response?.data?.message || "Failed to add dish";
            enqueueSnackbar(message, { variant: "error"})
            console.log(error);
        }
    });

    const getModalTitle = () => {
        switch(modalType) {
            case 'table': return 'Add Table';
            case 'category': return 'Add Category';
            case 'dish': return 'Add Dish';
            default: return 'Add Item';
        }
    }

    const renderTableForm = () => (
        <>
            <div>
                <label className="block text-[#ababab] mb-2 mt-3 text-sm font-medium">
                    Table Number
                </label>
                <div className="flex item-center rounded-lg p-3 px-4 bg-[#1f1f1f]">
                    <input 
                        type="number"
                        name="tableNo"
                        value={formData.tableNo || ""}
                        onChange={handleInputChange}
                        className='bg-transparent flex-1 text-white focus:outline-none'
                        required
                    />
                </div>
            </div>

            <div>
                <label className="block text-[#ababab] mb-2 mt-3 text-sm font-medium">
                    Number of Seats
                </label>
                <div className="flex item-center rounded-lg p-3 px-4 bg-[#1f1f1f]">
                    <input 
                        type="number"
                        name="seats"
                        value={formData.seats || ""}
                        onChange={handleInputChange}
                        className='bg-transparent flex-1 text-white focus:outline-none'
                        required
                    />
                </div>
            </div>
        </>
    );

    const renderCategoryForm = () => (
        <>
            <div>
                <label className="block text-[#ababab] mb-2 mt-3 text-sm font-medium">
                    Category Name
                </label>
                <div className="flex item-center rounded-lg p-3 px-4 bg-[#1f1f1f]">
                    <input 
                        type="text"
                        name="name"
                        value={formData.name || ""}
                        onChange={handleInputChange}
                        className='bg-transparent flex-1 text-white focus:outline-none'
                        required
                        placeholder="e.g., Starters, Main Course"
                    />
                </div>
            </div>

            <div>
                <label className="block text-[#ababab] mb-2 mt-3 text-sm font-medium">
                    Description
                </label>
                <div className="flex item-center rounded-lg p-3 px-4 bg-[#1f1f1f]">
                    <textarea 
                        name="description"
                        value={formData.description || ""}
                        onChange={handleInputChange}
                        className='bg-transparent flex-1 text-white focus:outline-none resize-none'
                        rows="3"
                        placeholder="Category description..."
                    />
                </div>
            </div>

            <div>
                <label className="block text-[#ababab] mb-2 mt-3 text-sm font-medium">
                    Icon (Emoji)
                </label>
                <div className="flex item-center rounded-lg p-3 px-4 bg-[#1f1f1f]">
                    <input 
                        type="text"
                        name="icon"
                        value={formData.icon || ""}
                        onChange={handleInputChange}
                        className='bg-transparent flex-1 text-white focus:outline-none'
                        placeholder="🍽️"
                        maxLength="2"
                    />
                </div>
            </div>
        </>
    );

    const renderDishForm = () => (
        <>
            <div>
                <label className="block text-[#ababab] mb-2 mt-3 text-sm font-medium">
                    Dish Name
                </label>
                <div className="flex item-center rounded-lg p-3 px-4 bg-[#1f1f1f]">
                    <input 
                        type="text"
                        name="name"
                        value={formData.name || ""}
                        onChange={handleInputChange}
                        className='bg-transparent flex-1 text-white focus:outline-none'
                        required
                        placeholder="e.g., Margherita Pizza"
                    />
                </div>
            </div>

            <div>
                <label className="block text-[#ababab] mb-2 mt-3 text-sm font-medium">
                    Description
                </label>
                <div className="flex item-center rounded-lg p-3 px-4 bg-[#1f1f1f]">
                    <textarea 
                        name="description"
                        value={formData.description || ""}
                        onChange={handleInputChange}
                        className='bg-transparent flex-1 text-white focus:outline-none resize-none'
                        rows="3"
                        placeholder="Dish description..."
                    />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-[#ababab] mb-2 mt-3 text-sm font-medium">
                        Price (Rs.)
                    </label>
                    <div className="flex item-center rounded-lg p-3 px-4 bg-[#1f1f1f]">
                        <input 
                            type="number"
                            name="price"
                            value={formData.price || ""}
                            onChange={handleInputChange}
                            className='bg-transparent flex-1 text-white focus:outline-none'
                            required
                            min="0"
                            step="0.01"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-[#ababab] mb-2 mt-3 text-sm font-medium">
                        Category
                    </label>
                    <div className="flex item-center rounded-lg p-3 px-4 bg-[#1f1f1f]">
                        <select 
                            name="categoryId"
                            value={formData.categoryId || ""}
                            onChange={handleInputChange}
                            className='bg-transparent flex-1 text-white focus:outline-none'
                            required
                        >
                            <option value="" className="bg-[#1f1f1f]">Select Category</option>
                            {categoriesData?.data?.map(category => (
                                <option key={category.id} value={category.id} className="bg-[#1f1f1f]">
                                    {category.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            <div>
                <label className="block text-[#ababab] mb-2 mt-3 text-sm font-medium">
                    Image URL
                </label>
                <div className="flex item-center rounded-lg p-3 px-4 bg-[#1f1f1f]">
                    <input 
                        type="url"
                        name="image"
                        value={formData.image || ""}
                        onChange={handleInputChange}
                        className='bg-transparent flex-1 text-white focus:outline-none'
                        placeholder="https://example.com/image.jpg"
                    />
                </div>
            </div>

            <div className="flex items-center gap-3 mt-4">
                <input 
                    type="checkbox"
                    name="vegetarian"
                    checked={formData.vegetarian || false}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-green-600 bg-gray-100 border-gray-300 rounded focus:ring-green-500"
                />
                <label className="text-[#ababab] text-sm font-medium">
                    Vegetarian Dish
                </label>
            </div>
        </>
    );

    const renderFormContent = () => {
        switch(modalType) {
            case 'table': return renderTableForm();
            case 'category': return renderCategoryForm();
            case 'dish': return renderDishForm();
            default: return <div>Unknown modal type</div>;
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <motion.div
                initial={{opacity: 0, scale: 0.9}}
                animate={{opacity: 1, scale: 1}}
                exit={{opacity: 0, scale: 0.9}}
                transition={{duration: 0.3, ease: "easeInOut"}}
                className="bg-[#262626] p-6 rounded-lg shadow-lg w-96 max-h-[90vh] overflow-y-auto"
            >

                {/*Model Header*/}
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-[#f5f5f5] text-xl font-semibold">{getModalTitle()}</h2>
                    <button onClick={handleCloseModal} className="text-[#f5f5f5] hover:text-red-500">
                        <IoMdClose size={24} />
                    </button>
                </div>

                {/*Model Body*/}
                <form onSubmit={handleSubmit} className="space-y-4 mt-10">
                    {renderFormContent()}
                    
                    <button 
                        type="submit" 
                        className="w-full rounded-lg mt-6 py-3 text-lg bg-yellow-400 text-gray-900 font-bold cursor-pointer hover:bg-yellow-500 transition-colors"
                        disabled={tableMutation.isPending || categoryMutation.isPending || dishMutation.isPending}
                    >
                        {(tableMutation.isPending || categoryMutation.isPending || dishMutation.isPending) 
                            ? 'Adding...' 
                            : getModalTitle()
                        }
                    </button>
                </form>

            </motion.div>
        </div>
    );
}

export default Model;