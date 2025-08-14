import React, { useState } from 'react';
import { useMutation } from "@tanstack/react-query";
import { login, register } from "../https/index.js";
import { enqueueSnackbar } from "notistack";
import { useDispatch } from "react-redux";
import { setUser } from "../redux/slices/userSlice.js";
import { useNavigate } from "react-router-dom";

function Auth() {
    const [activeView, setActiveView] = useState('login');
    const [isSliding, setIsSliding] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showRegPassword, setShowRegPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [loginData, setLoginData] = useState({
        email: '',
        password: ''
    });

    const [registerData, setRegisterData] = useState({
        name: '',
        email: '',
        phone: '',
        role: '',
        password: '',
        confirmPassword: ''
    });

    const handleSlideToRegister = () => {
        setIsSliding(true);
        setTimeout(() => {
            setActiveView('register');
            setIsSliding(false);
        }, 300);
    };

    const handleSlideToLogin = () => {
        setIsSliding(true);
        setTimeout(() => {
            setActiveView('login');
            setIsSliding(false);
        }, 300);
    };

    const handleLoginChange = (e) => {
        setLoginData({ ...loginData, [e.target.name]: e.target.value });
    };

    const handleRegisterChange = (e) => {
        setRegisterData({ ...registerData, [e.target.name]: e.target.value });
    };

    const loginMutation = useMutation({
        mutationFn: (reqData) => login(reqData),
        onSuccess: (res) => {
            const { data } = res;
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

    const registerMutation = useMutation({
        mutationFn: (reqData) => register(reqData),
        onSuccess: (res) => {
            const { data } = res;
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

    const handleLogin = (e) => {
        e.preventDefault();
        if (loginData.email && loginData.password) {
            loginMutation.mutate(loginData);
        }
    };

    const handleRegister = (e) => {
        e.preventDefault();
        if (registerData.password !== registerData.confirmPassword) {
            enqueueSnackbar("Passwords do not match", { variant: "error" });
            return;
        }
        const { confirmPassword, ...submitData } = registerData;
        registerMutation.mutate(submitData);
    };

    return (
        <div className="min-h-screen bg-[#1f1f1f] flex flex-col lg:flex-row">
            {/* Left Side - Restaurant Image with Quote */}
            <div className="flex-1 relative overflow-hidden min-h-[40vh] lg:min-h-screen">
                <img 
                    src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80"
                    alt="Restaurant interior"
                    className="w-full h-full object-cover"
                />
                
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black/40"></div>
                
                {/* Quote overlay */}
                <div className="absolute bottom-4 left-4 right-4 lg:bottom-20 lg:left-12 lg:right-12 text-white">
                    <div className="bg-black/30 backdrop-blur-sm rounded-xl lg:rounded-2xl p-4 lg:p-8 border border-white/10">
                        <div className="text-3xl lg:text-6xl text-[#f6b100] mb-3 lg:mb-6">"</div>
                        <p className="text-base lg:text-2xl font-light leading-relaxed mb-4 lg:mb-6">
                            Serve customers the best food with prompt and friendly service in a welcoming atmosphere, and they'll keep coming back.
                        </p>
                        <div className="flex items-center gap-3 lg:gap-4">
                            <div className="w-8 h-8 lg:w-12 lg:h-12 bg-[#f6b100] rounded-full flex items-center justify-center">
                                <span className="text-black font-bold text-sm lg:text-lg">RK</span>
                            </div>
                            <div>
                                <p className="font-medium text-sm lg:text-base">Ray Kroc, founder of Good Eats Grill</p>
                            </div>
                        </div>
                        
                        {/* Pagination dots */}
                        <div className="flex gap-2 mt-4 lg:mt-8">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                            <div className="w-6 lg:w-8 h-2 bg-[#f6b100] rounded-full"></div>
                            <div className="w-2 h-2 bg-white/40 rounded-full"></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side - Authentication */}
            <div className="w-full lg:w-[600px] xl:w-[700px] bg-[#2a2a2a] flex flex-col">
                {/* Header */}
                <div className="p-4 lg:p-8 border-b border-[#383838]">
                    <div className="flex items-center justify-center mb-3 lg:mb-4">
                        <div className="w-10 h-10 lg:w-12 lg:h-12 bg-[#f6b100] rounded-full flex items-center justify-center">
                            <svg className="w-5 h-5 lg:w-6 lg:h-6 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                            </svg>
                        </div>
                    </div>
                    <h1 className="text-xl lg:text-3xl font-bold text-[#f6b100] text-center mb-1 lg:mb-2">Employee Login</h1>
                    <p className="text-[#ababab] text-center text-sm lg:text-base">Choose your account to start your shift</p>
                </div>

                {/* Sliding Container */}
                <div className="flex-1 relative overflow-hidden">
                    <div className={`flex transition-transform duration-300 ease-in-out h-full ${
                        activeView === 'register' ? '-translate-x-full' : 'translate-x-0'
                    }`}>
                        {/* Login View */}
                        <div className="w-full flex-shrink-0 p-4 lg:p-8 flex flex-col justify-center">
                            <div className="max-w-md mx-auto w-full space-y-6 lg:space-y-8">
                                <div className="text-center mb-6 lg:mb-8">
                                    <h2 className="text-xl lg:text-2xl font-bold text-white mb-2">Welcome Back</h2>
                                    <p className="text-[#ababab] text-sm lg:text-base">Please enter your credentials to continue</p>
                                </div>

                                <form onSubmit={handleLogin} className="space-y-4 lg:space-y-6">
                                    {/* Email Field */}
                                    <div>
                                        <label className="block text-sm lg:text-base font-medium text-[#ababab] mb-2">
                                            Employee Email
                                        </label>
                                        <div className="relative">
                                            <input
                                                type="email"
                                                name="email"
                                                value={loginData.email}
                                                onChange={handleLoginChange}
                                                placeholder="Enter your work email"
                                                className="w-full px-3 lg:px-4 py-2.5 lg:py-3 bg-[#383838] border border-[#4a4a4a] rounded-lg lg:rounded-xl text-[#f5f5f5] placeholder-[#ababab] focus:outline-none focus:border-[#f6b100] transition-all duration-200 text-sm lg:text-base"
                                                required
                                            />
                                            <div className="absolute right-3 lg:right-4 top-1/2 transform -translate-y-1/2">
                                                <svg className="w-4 h-4 lg:w-5 lg:h-5 text-[#ababab]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                                                </svg>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Password Field */}
                                    <div>
                                        <label className="block text-sm lg:text-base font-medium text-[#ababab] mb-2">
                                            Password
                                        </label>
                                        <div className="relative">
                                            <input
                                                type={showPassword ? "text" : "password"}
                                                name="password"
                                                value={loginData.password}
                                                onChange={handleLoginChange}
                                                placeholder="Enter your password"
                                                className="w-full px-3 lg:px-4 py-2.5 lg:py-3 bg-[#383838] border border-[#4a4a4a] rounded-lg lg:rounded-xl text-[#f5f5f5] placeholder-[#ababab] focus:outline-none focus:border-[#f6b100] transition-all duration-200 pr-10 lg:pr-12 text-sm lg:text-base"
                                                required
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="absolute right-3 lg:right-4 top-1/2 transform -translate-y-1/2 text-[#ababab] hover:text-[#f5f5f5] transition-colors"
                                            >
                                                {showPassword ? (
                                                    <svg className="w-4 h-4 lg:w-5 lg:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                                                    </svg>
                                                ) : (
                                                    <svg className="w-4 h-4 lg:w-5 lg:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                                    </svg>
                                                )}
                                            </button>
                                        </div>
                                    </div>

                                    {/* Remember Me & Forgot Password */}
                                    <div className="flex items-center justify-between text-xs lg:text-sm">
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input type="checkbox" className="w-3 h-3 lg:w-4 lg:h-4 bg-[#383838] border border-[#4a4a4a] rounded focus:ring-[#f6b100] text-[#f6b100]" />
                                            <span className="text-[#ababab]">Remember me</span>
                                        </label>
                                        <a href="#" className="text-[#f6b100] hover:text-[#e09900] transition-colors">
                                            Forgot password?
                                        </a>
                                    </div>

                                    {/* Login Button */}
                                    <button
                                        type="submit"
                                        disabled={loginMutation.isPending || !loginData.email || !loginData.password}
                                        className="w-full py-2.5 lg:py-3 bg-[#f6b100] hover:bg-[#e09900] disabled:bg-[#4a4a4a] disabled:cursor-not-allowed text-black font-bold text-sm lg:text-base rounded-lg lg:rounded-xl transition-all duration-200 disabled:text-[#ababab] flex items-center justify-center gap-2"
                                    >
                                        {loginMutation.isPending ? (
                                            <>
                                                <div className="w-4 h-4 lg:w-5 lg:h-5 border-2 border-[#1f1f1f] border-t-transparent rounded-full animate-spin"></div>
                                                Signing in...
                                            </>
                                        ) : (
                                            <>
                                                <svg className="w-4 h-4 lg:w-5 lg:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                                                </svg>
                                                Access Dashboard
                                            </>
                                        )}
                                    </button>
                                </form>

                                {/* Register Link */}
                                <div className="text-center pt-4 lg:pt-6">
                                    <p className="text-[#ababab] text-sm lg:text-base mb-2">New employee?</p>
                                    <button
                                        onClick={handleSlideToRegister}
                                        className="text-[#f6b100] hover:text-[#e09900] font-medium transition-colors duration-200 text-sm lg:text-base"
                                    >
                                        Register here →
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Register View */}
                        <div className="w-full flex-shrink-0 p-4 lg:p-8 flex flex-col">
                            <div className="max-w-md mx-auto w-full space-y-4 lg:space-y-6">
                                <div className="text-center mb-4 lg:mb-6">
                                    <h2 className="text-xl lg:text-2xl font-bold text-[#f5f5f5] mb-2">Create Employee Account</h2>
                                    <p className="text-[#ababab] text-sm lg:text-base">Join our team and start your journey</p>
                                </div>

                                {/* Registration Form */}
                                <div className="max-h-[60vh] lg:max-h-[70vh] overflow-y-auto pr-2">
                                    <form onSubmit={handleRegister} className="space-y-4 lg:space-y-5">
                                        <div>
                                            <label className="block text-sm lg:text-base font-medium text-[#ababab] mb-2">
                                                Full Name
                                            </label>
                                            <input
                                                type="text"
                                                name="name"
                                                value={registerData.name}
                                                onChange={handleRegisterChange}
                                                placeholder="Enter your full name"
                                                className="w-full px-3 lg:px-4 py-2.5 lg:py-3 bg-[#383838] border border-[#4a4a4a] rounded-lg lg:rounded-xl text-[#f5f5f5] placeholder-[#ababab] focus:outline-none focus:border-[#f6b100] transition-all duration-200 text-sm lg:text-base"
                                                required
                                            />
                                        </div>
                                        
                                        <div>
                                            <label className="block text-sm lg:text-base font-medium text-[#ababab] mb-2">
                                                Email Address
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={registerData.email}
                                                onChange={handleRegisterChange}
                                                placeholder="Enter your work email"
                                                className="w-full px-3 lg:px-4 py-2.5 lg:py-3 bg-[#383838] border border-[#4a4a4a] rounded-lg lg:rounded-xl text-[#f5f5f5] placeholder-[#ababab] focus:outline-none focus:border-[#f6b100] transition-all duration-200 text-sm lg:text-base"
                                                required
                                            />
                                        </div>
                                        
                                        <div>
                                            <label className="block text-sm lg:text-base font-medium text-[#ababab] mb-2">
                                                Phone Number
                                            </label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={registerData.phone}
                                                onChange={handleRegisterChange}
                                                placeholder="Enter your contact number"
                                                className="w-full px-3 lg:px-4 py-2.5 lg:py-3 bg-[#383838] border border-[#4a4a4a] rounded-lg lg:rounded-xl text-[#f5f5f5] placeholder-[#ababab] focus:outline-none focus:border-[#f6b100] transition-all duration-200 text-sm lg:text-base"
                                                required
                                            />
                                        </div>
                                        
                                        <div>
                                            <label className="block text-sm lg:text-base font-medium text-[#ababab] mb-2">
                                                Employee Role
                                            </label>
                                            <select 
                                                name="role"
                                                value={registerData.role}
                                                onChange={handleRegisterChange}
                                                className="w-full px-3 lg:px-4 py-2.5 lg:py-3 bg-[#383838] border border-[#4a4a4a] rounded-lg lg:rounded-xl text-[#f5f5f5] focus:outline-none focus:border-[#f6b100] transition-all duration-200 text-sm lg:text-base"
                                                required
                                            >
                                                <option value="">Select Role</option>
                                                <option value="STAFF">Staff Member</option>
                                                <option value="CASHIER">Cashier</option>
                                                <option value="ADMIN">Admin</option>
                                            </select>
                                        </div>
                                        
                                        <div>
                                            <label className="block text-sm lg:text-base font-medium text-[#ababab] mb-2">
                                                Password
                                            </label>
                                            <div className="relative">
                                                <input
                                                    type={showRegPassword ? "text" : "password"}
                                                    name="password"
                                                    value={registerData.password}
                                                    onChange={handleRegisterChange}
                                                    placeholder="Create a secure password"
                                                    className="w-full px-3 lg:px-4 py-2.5 lg:py-3 bg-[#383838] border border-[#4a4a4a] rounded-lg lg:rounded-xl text-[#f5f5f5] placeholder-[#ababab] focus:outline-none focus:border-[#f6b100] transition-all duration-200 pr-10 lg:pr-12 text-sm lg:text-base"
                                                    required
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowRegPassword(!showRegPassword)}
                                                    className="absolute right-3 lg:right-4 top-1/2 transform -translate-y-1/2 text-[#ababab] hover:text-[#f5f5f5] transition-colors"
                                                >
                                                    {showRegPassword ? (
                                                        <svg className="w-4 h-4 lg:w-5 lg:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                                                        </svg>
                                                    ) : (
                                                        <svg className="w-4 h-4 lg:w-5 lg:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                                        </svg>
                                                    )}
                                                </button>
                                            </div>
                                        </div>
                                        
                                        <div>
                                            <label className="block text-sm lg:text-base font-medium text-[#ababab] mb-2">
                                                Confirm Password
                                            </label>
                                            <div className="relative">
                                                <input
                                                    type={showConfirmPassword ? "text" : "password"}
                                                    name="confirmPassword"
                                                    value={registerData.confirmPassword}
                                                    onChange={handleRegisterChange}
                                                    placeholder="Confirm your password"
                                                    className="w-full px-3 lg:px-4 py-2.5 lg:py-3 bg-[#383838] border border-[#4a4a4a] rounded-lg lg:rounded-xl text-[#f5f5f5] placeholder-[#ababab] focus:outline-none focus:border-[#f6b100] transition-all duration-200 pr-10 lg:pr-12 text-sm lg:text-base"
                                                    required
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                                    className="absolute right-3 lg:right-4 top-1/2 transform -translate-y-1/2 text-[#ababab] hover:text-[#f5f5f5] transition-colors"
                                                >
                                                    {showConfirmPassword ? (
                                                        <svg className="w-4 h-4 lg:w-5 lg:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                                                        </svg>
                                                    ) : (
                                                        <svg className="w-4 h-4 lg:w-5 lg:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                                        </svg>
                                                    )}
                                                </button>
                                            </div>
                                        </div>
                                        
                                        {/* Terms and Conditions */}
                                        <div className="flex items-start gap-2">
                                            <input 
                                                type="checkbox" 
                                                id="terms"
                                                name="acceptTerms"
                                                checked={registerData.acceptTerms}
                                                onChange={handleRegisterChange}
                                                className="w-3 h-3 lg:w-4 lg:h-4 mt-1 bg-[#383838] border border-[#4a4a4a] rounded focus:ring-[#f6b100] text-[#f6b100]" 
                                                required 
                                            />
                                            <label htmlFor="terms" className="text-xs lg:text-sm text-[#ababab] leading-relaxed">
                                                I agree to the{' '}
                                                <a href="#" className="text-[#f6b100] hover:text-[#e09900] transition-colors">
                                                    Terms and Conditions
                                                </a>
                                                {' '}and{' '}
                                                <a href="#" className="text-[#f6b100] hover:text-[#e09900] transition-colors">
                                                    Privacy Policy
                                                </a>
                                            </label>
                                        </div>

                                        {/* Register Button */}
                                        <button
                                            type="submit"
                                            disabled={registerMutation.isPending || !registerData.acceptTerms}
                                            className="w-full py-2.5 lg:py-3 bg-[#f6b100] hover:bg-[#e09900] disabled:bg-[#4a4a4a] disabled:cursor-not-allowed text-black font-bold text-sm lg:text-base rounded-lg lg:rounded-xl transition-all duration-200 disabled:text-[#ababab] flex items-center justify-center gap-2"
                                        >
                                            {registerMutation.isPending ? (
                                                <>
                                                    <div className="w-4 h-4 lg:w-5 lg:h-5 border-2 border-[#1f1f1f] border-t-transparent rounded-full animate-spin"></div>
                                                    Creating account...
                                                </>
                                            ) : (
                                                <>
                                                    <svg className="w-4 h-4 lg:w-5 lg:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                                                    </svg>
                                                    Create Account
                                                </>
                                            )}
                                        </button>
                                    </form>
                                </div>

                                {/* Login Link */}
                                <div className="text-center pt-4">
                                    <p className="text-[#ababab] text-sm lg:text-base mb-2">Already have an account?</p>
                                    <button
                                        onClick={handleSlideToLogin}
                                        className="text-[#f6b100] hover:text-[#e09900] font-medium transition-colors duration-200 text-sm lg:text-base"
                                    >
                                        ← Back to Login
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Auth;