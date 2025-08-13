import React, {useState} from 'react';
// Use data URLs for images to avoid network issues
const restaurant = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'%3E%3Crect width='800' height='600' fill='%23607D8B'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='white' font-size='24' font-family='Arial, sans-serif'%3ERestaurant Interior%3C/text%3E%3C/svg%3E";
const logo = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='100' viewBox='0 0 200 100'%3E%3Crect width='200' height='100' fill='%232196F3'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='white' font-size='14' font-family='Arial, sans-serif'%3ERestaurant POS System%3C/text%3E%3C/svg%3E";
import Register from "../components/auth/Register.jsx";
import Login from "../components/auth/Login.jsx";

function Auth() {

    const [isRegister, setIsRegister] = useState(false);

    return (
        <div className="flex min-h-screen w-full overflow-hidden">
            { /* Left Section */ }
            <div className="w-2/3 relative h-screen overflow-hidden">
                <img
                    src={restaurant}
                    alt="Restaurant"
                    className="w-full h-full object-cover select-none"
                />

                <div className="absolute inset-0 bg-black opacity-80"></div>

                { /* Centered Quote */ }
                <div className="absolute inset-0 flex flex-col justify-end items-start pb-10 px-8">
                    <blockquote className="text-xl italic text-white">
                        "Serve customers the best food with prompt and friendly service in a
                        welcoming atmosphere, and they'll keep coming back."
                        <footer className="mt-4 text-yellow-400 not-italic">
                            - Founder of the Restaurant
                        </footer>
                    </blockquote>
                </div>
            </div>

            { /* Right Section */ }
            <div className="w-1/3 h-screen bg-[#1a1a1a] p-5 px-10 overflow-y-auto">
                <div className="flex flex-col items-center gap-2">
                    <img src={logo} alt="Restro Logo" className="h-16 border-2 border-gray-600 rounded-full p-1" />
                    <h1 className="text-lg  font-semibold text-[#f5f5f5] tracking-wide">Restro</h1>
                </div>

                <h2 className="text-2xl text-center mt-2 font-semibold text-yellow-400 mb-5">
                    {isRegister ? "Employee Registration" : "Employee Login" }
                </h2>

                { /* Components */ }
                {isRegister ? <Register setIsRegister={setIsRegister} /> : <Login />}


                <div className="flex justify-center mt-3">
                    <p className="text-sm text-[#ababab]">
                        {isRegister ? "Already have an account?" : "Don't have an account?"}
                        <a onClick={()=> setIsRegister(!isRegister)} className="text-yellow-400 font-semibold ml-2 hover:underline" href="#">
                            {isRegister ? "Sign in" : "Sign up"}
                        </a>
                    </p>
                </div>

            </div>
        </div>
    );
}

export default Auth;