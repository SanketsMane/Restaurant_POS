import React, { useState } from 'react';
import { useMutation } from "@tanstack/react-query";
import { login } from "../../https/index.js";
import { enqueueSnackbar } from "notistack";
import { useDispatch } from "react-redux";
import { setUser } from "../../redux/slices/userSlice.js";
import { useNavigate } from "react-router-dom";

function Login() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const [focusedField, setFocusedField] = useState(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        loginMutation.mutate(formData);
    };

    const loginMutation = useMutation({
        mutationFn: (reqData) => login(reqData),
        onSuccess: (res) => {
            const { data } = res;
            console.log(data);
            const { _id, name, email, phone, role } = data.data;
            dispatch(setUser({ _id, name, email, phone, role }));
            enqueueSnackbar("Welcome back! Login successful.", { variant: "success" });
            navigate("/");
        },
        onError: (error) => {
            const { response } = error;
            enqueueSnackbar(response?.data?.message || "Login failed", { variant: "error" });
        }
    });

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div className="space-y-3">
                <label className="block text-sm font-semibold text-[#f5f5f5] uppercase tracking-wide">
                    Employee Email
                </label>
                <div className="relative group">
                    {/* Glowing border effect */}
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
                        
                        {/* Floating icon */}
                        <div className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-colors duration-300 ${focusedField === 'email' ? 'text-[#f6b100]' : 'text-[#ababab]'}`}>
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            {/* Password Field */}
            <div className="space-y-3">
                <label className="block text-sm font-semibold text-[#f5f5f5] uppercase tracking-wide">
                    Password
                </label>
                <div className="relative group">
                    {/* Glowing border effect */}
                    <div className={`absolute -inset-0.5 bg-gradient-to-r from-[#f6b100] to-[#e09900] rounded-xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-300 ${focusedField === 'password' ? 'opacity-30' : ''}`}></div>
                    
                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            onFocus={() => setFocusedField('password')}
                            onBlur={() => setFocusedField(null)}
                            placeholder="Enter your secure password"
                            className="w-full px-6 py-4 pr-16 bg-[#383838] border-2 border-[#4a4a4a] rounded-xl 
                                     focus:outline-none focus:border-[#f6b100] focus:bg-[#2a2a2a]
                                     text-[#f5f5f5] placeholder-[#ababab] 
                                     transition-all duration-300 text-lg
                                     hover:border-[#5a5a5a] hover:bg-[#2a2a2a]"
                            required
                        />
                        
                        {/* Password toggle button */}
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

            {/* Remember me & Forgot password */}
            <div className="flex items-center justify-between">
                <label className="flex items-center gap-3 cursor-pointer group">
                    <div className="relative">
                        <input type="checkbox" className="sr-only" />
                        <div className="w-5 h-5 bg-[#383838] border-2 border-[#4a4a4a] rounded group-hover:border-[#f6b100] transition-colors duration-200"></div>
                        <svg className="w-3 h-3 text-[#f6b100] absolute top-0.5 left-0.5 hidden" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <span className="text-[#ababab] text-sm group-hover:text-[#f5f5f5] transition-colors duration-200">Remember me</span>
                </label>
                
                <a href="#" className="text-[#f6b100] hover:text-[#e09900] text-sm font-medium transition-colors duration-200 hover:underline">
                    Forgot password?
                </a>
            </div>

            {/* Submit Button */}
            <button
                type="submit"
                disabled={loginMutation.isPending}
                className="w-full relative group overflow-hidden"
            >
                {/* Button background with gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#f6b100] to-[#e09900] rounded-xl transition-transform duration-300 group-hover:scale-105"></div>
                
                {/* Button content */}
                <div className="relative px-8 py-4 flex items-center justify-center gap-3 text-[#1f1f1f] font-bold text-lg">
                    {loginMutation.isPending ? (
                        <>
                            <div className="w-6 h-6 border-3 border-[#1f1f1f] border-t-transparent rounded-full animate-spin"></div>
                            <span>Signing you in...</span>
                        </>
                    ) : (
                        <>
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                            </svg>
                            <span>Access Dashboard</span>
                        </>
                    )}
                </div>
                
                {/* Hover effect overlay */}
                <div className="absolute inset-0 bg-white/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>

            {/* Quick access note */}
            <div className="text-center">
                <p className="text-[#ababab] text-sm flex items-center justify-center gap-2">
                    <svg className="w-4 h-4 text-[#f6b100]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    Secure employee access only
                </p>
            </div>
        </form>
    );
}

export default Login;