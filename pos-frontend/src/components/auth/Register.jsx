import React, { useState } from 'react';
import { useMutation } from "@tanstack/react-query";
import { register } from "../../https/index.js";
import { enqueueSnackbar } from "notistack";
import { useDispatch } from "react-redux";
import { setUser } from "../../redux/slices/userSlice.js";
import { useNavigate } from "react-router-dom";

function Register() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
        role: "STAFF"
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [focusedField, setFocusedField] = useState(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (formData.password !== formData.confirmPassword) {
            enqueueSnackbar("Passwords do not match", { variant: "error" });
            return;
        }

        const { confirmPassword, ...submitData } = formData;
        registerMutation.mutate(submitData);
    };

    const registerMutation = useMutation({
        mutationFn: (reqData) => register(reqData),
        onSuccess: (res) => {
            const { data } = res;
            console.log(data);
            const { _id, name, email, phone, role } = data.data;
            dispatch(setUser({ _id, name, email, phone, role }));
            enqueueSnackbar("Registration successful! Welcome to SmartDine POS.", { variant: "success" });
            navigate("/");
        },
        onError: (error) => {
            const { response } = error;
            enqueueSnackbar(response?.data?.message || "Registration failed", { variant: "error" });
        }
    });

    const roleOptions = [
        { value: "STAFF", label: "Staff Member", icon: "👤" },
        { value: "CASHIER", label: "Cashier", icon: "💰" },
        { value: "ADMIN", label: "Admin", icon: "⚡" }
    ];

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Field */}
            <div className="space-y-3">
                <label className="block text-sm font-semibold text-[#f5f5f5] uppercase tracking-wide">
                    Full Name
                </label>
                <div className="relative group">
                    <div className={`absolute -inset-0.5 bg-gradient-to-r from-[#f6b100] to-[#e09900] rounded-xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-300 ${focusedField === 'name' ? 'opacity-30' : ''}`}></div>
                    
                    <div className="relative">
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            onFocus={() => setFocusedField('name')}
                            onBlur={() => setFocusedField(null)}
                            placeholder="Enter your full name"
                            className="w-full px-6 py-4 bg-[#383838] border-2 border-[#4a4a4a] rounded-xl 
                                     focus:outline-none focus:border-[#f6b100] focus:bg-[#2a2a2a]
                                     text-[#f5f5f5] placeholder-[#ababab] 
                                     transition-all duration-300 text-lg
                                     hover:border-[#5a5a5a] hover:bg-[#2a2a2a]"
                            required
                        />
                        
                        <div className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-colors duration-300 ${focusedField === 'name' ? 'text-[#f6b100]' : 'text-[#ababab]'}`}>
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            {/* Email Field */}
            <div className="space-y-3">
                <label className="block text-sm font-semibold text-[#f5f5f5] uppercase tracking-wide">
                    Work Email
                </label>
                <div className="relative group">
                    <div className={`absolute -inset-0.5 bg-gradient-to-r from-[#f6b100] to-[#e09900] rounded-xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-300 ${focusedField === 'email' ? 'opacity-30' : ''}`}></div>
                    
                    <div className="relative">
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            onFocus={() => setFocusedField('email')}
                            onBlur={() => setFocusedField(null)}
                            placeholder="Enter your work email"
                            className="w-full px-6 py-4 bg-[#383838] border-2 border-[#4a4a4a] rounded-xl 
                                     focus:outline-none focus:border-[#f6b100] focus:bg-[#2a2a2a]
                                     text-[#f5f5f5] placeholder-[#ababab] 
                                     transition-all duration-300 text-lg
                                     hover:border-[#5a5a5a] hover:bg-[#2a2a2a]"
                            required
                        />
                        
                        <div className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-colors duration-300 ${focusedField === 'email' ? 'text-[#f6b100]' : 'text-[#ababab]'}`}>
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            {/* Phone Field */}
            <div className="space-y-3">
                <label className="block text-sm font-semibold text-[#f5f5f5] uppercase tracking-wide">
                    Phone Number
                </label>
                <div className="relative group">
                    <div className={`absolute -inset-0.5 bg-gradient-to-r from-[#f6b100] to-[#e09900] rounded-xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-300 ${focusedField === 'phone' ? 'opacity-30' : ''}`}></div>
                    
                    <div className="relative">
                        <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            onFocus={() => setFocusedField('phone')}
                            onBlur={() => setFocusedField(null)}
                            placeholder="Enter your contact number"
                            className="w-full px-6 py-4 bg-[#383838] border-2 border-[#4a4a4a] rounded-xl 
                                     focus:outline-none focus:border-[#f6b100] focus:bg-[#2a2a2a]
                                     text-[#f5f5f5] placeholder-[#ababab] 
                                     transition-all duration-300 text-lg
                                     hover:border-[#5a5a5a] hover:bg-[#2a2a2a]"
                            required
                        />
                        
                        <div className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-colors duration-300 ${focusedField === 'phone' ? 'text-[#f6b100]' : 'text-[#ababab]'}`}>
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            {/* Role Selection */}
            <div className="space-y-3">
                <label className="block text-sm font-semibold text-[#f5f5f5] uppercase tracking-wide">
                    Employee Role
                </label>
                <div className="grid grid-cols-3 gap-3">
                    {roleOptions.map((option) => (
                        <label key={option.value} className="cursor-pointer">
                            <input
                                type="radio"
                                name="role"
                                value={option.value}
                                checked={formData.role === option.value}
                                onChange={handleChange}
                                className="sr-only"
                            />
                            <div className={`p-4 rounded-xl border-2 transition-all duration-300 text-center
                                           ${formData.role === option.value 
                                               ? 'border-[#f6b100] bg-[#2a2a2a] shadow-lg shadow-[#f6b100]/20' 
                                               : 'border-[#4a4a4a] bg-[#383838] hover:border-[#5a5a5a] hover:bg-[#2a2a2a]'
                                           }`}>
                                <div className="text-2xl mb-2">{option.icon}</div>
                                <div className={`text-sm font-medium transition-colors duration-300 
                                               ${formData.role === option.value ? 'text-[#f6b100]' : 'text-[#f5f5f5]'}`}>
                                    {option.label}
                                </div>
                            </div>
                        </label>
                    ))}
                </div>
            </div>

            {/* Password Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Password */}
                <div className="space-y-3">
                    <label className="block text-sm font-semibold text-[#f5f5f5] uppercase tracking-wide">
                        Password
                    </label>
                    <div className="relative group">
                        <div className={`absolute -inset-0.5 bg-gradient-to-r from-[#f6b100] to-[#e09900] rounded-xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-300 ${focusedField === 'password' ? 'opacity-30' : ''}`}></div>
                        
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                onFocus={() => setFocusedField('password')}
                                onBlur={() => setFocusedField(null)}
                                placeholder="Create secure password"
                                className="w-full px-6 py-4 pr-16 bg-[#383838] border-2 border-[#4a4a4a] rounded-xl 
                                         focus:outline-none focus:border-[#f6b100] focus:bg-[#2a2a2a]
                                         text-[#f5f5f5] placeholder-[#ababab] 
                                         transition-all duration-300 text-lg
                                         hover:border-[#5a5a5a] hover:bg-[#2a2a2a]"
                                required
                            />
                            
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-all duration-300 p-1 rounded-lg hover:bg-[#4a4a4a] ${focusedField === 'password' ? 'text-[#f6b100]' : 'text-[#ababab]'}`}
                            >
                                {showPassword ? (
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                                    </svg>
                                ) : (
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                    </svg>
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Confirm Password */}
                <div className="space-y-3">
                    <label className="block text-sm font-semibold text-[#f5f5f5] uppercase tracking-wide">
                        Confirm Password
                    </label>
                    <div className="relative group">
                        <div className={`absolute -inset-0.5 bg-gradient-to-r from-[#f6b100] to-[#e09900] rounded-xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-300 ${focusedField === 'confirmPassword' ? 'opacity-30' : ''}`}></div>
                        
                        <div className="relative">
                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                onFocus={() => setFocusedField('confirmPassword')}
                                onBlur={() => setFocusedField(null)}
                                placeholder="Confirm your password"
                                className="w-full px-6 py-4 pr-16 bg-[#383838] border-2 border-[#4a4a4a] rounded-xl 
                                         focus:outline-none focus:border-[#f6b100] focus:bg-[#2a2a2a]
                                         text-[#f5f5f5] placeholder-[#ababab] 
                                         transition-all duration-300 text-lg
                                         hover:border-[#5a5a5a] hover:bg-[#2a2a2a]"
                                required
                            />
                            
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-all duration-300 p-1 rounded-lg hover:bg-[#4a4a4a] ${focusedField === 'confirmPassword' ? 'text-[#f6b100]' : 'text-[#ababab]'}`}
                            >
                                {showConfirmPassword ? (
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                                    </svg>
                                ) : (
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                    </svg>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Terms and Conditions */}
            <div className="flex items-start gap-3">
                <div className="relative mt-1">
                    <input type="checkbox" className="sr-only" required />
                    <div className="w-5 h-5 bg-[#383838] border-2 border-[#4a4a4a] rounded group-hover:border-[#f6b100] transition-colors duration-200"></div>
                </div>
                <label className="text-sm text-[#ababab] leading-relaxed cursor-pointer">
                    I agree to the restaurant's employee <a href="#" className="text-[#f6b100] hover:text-[#e09900] underline">Terms of Service</a> and <a href="#" className="text-[#f6b100] hover:text-[#e09900] underline">Privacy Policy</a>
                </label>
            </div>

            {/* Submit Button */}
            <button
                type="submit"
                disabled={registerMutation.isPending}
                className="w-full relative group overflow-hidden"
            >
                <div className="absolute inset-0 bg-gradient-to-r from-[#f6b100] to-[#e09900] rounded-xl transition-transform duration-300 group-hover:scale-105"></div>
                
                <div className="relative px-8 py-4 flex items-center justify-center gap-3 text-[#1f1f1f] font-bold text-lg">
                    {registerMutation.isPending ? (
                        <>
                            <div className="w-6 h-6 border-3 border-[#1f1f1f] border-t-transparent rounded-full animate-spin"></div>
                            <span>Creating account...</span>
                        </>
                    ) : (
                        <>
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                            </svg>
                            <span>Join the Team</span>
                        </>
                    )}
                </div>
                
                <div className="absolute inset-0 bg-white/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>

            {/* Security note */}
            <div className="text-center">
                <p className="text-[#ababab] text-sm flex items-center justify-center gap-2">
                    <svg className="w-4 h-4 text-[#f6b100]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    Your data is encrypted and secure
                </p>
            </div>
        </form>
    );
}

export default Register;