
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import showImg from '../assets/show.png';
import icon from '../assets/icon.png';

const BACK_URL = import.meta.env.VITE_BACK_URL;

export default function Home() {

    const handleLogin = () => {
        window.location.href = `${import.meta.env.VITE_BACK_URL}/auth/google`;
    };

    const navigate = useNavigate();


    useEffect(() => {
        fetch(`${BACK_URL}/api/user`, { 
            // method : "GET",
            credentials: "include" })
            .then(res => {
                if (res.ok) {
                    navigate("/admin");
                }
            })
            .catch(console.error);
    });

    return (

        <div className=" bg-black/90 min-h-screen flex-col justify-between items-between">

            {/* Logo */}
            <div className=" border-b flex flex-row bg-white/90 py-4 pl-4 ">
                <img src= {icon}
                    alt="mlinks"
                    onClick={() => navigate('/')}
                    className=" cursor-pointer w-[35px] h-auto"
                />
                <h1 onClick={() => navigate('/')}
                    className="cursor-pointer font-sans text-3xl font-bold text-black/90 tracking-wide">
                    mLinks
                </h1>
            </div>



            {/* Mid Section */}
            <div className="flex flex-row min-h-[calc(100vh-125.6px)] bg-white/90 px-12 justify-center items-center">

                {/* Left Section */}
                <div className=" flex flex-col flex-grow gap-12 justify-center items-center max-w-lg">

                    {/* Slogan */}
                    <div className=" flex flex-col items-center justify-between items-between gap-6">

                        <p className=" text-center font-bold text-3xl text-black/90 text-4xl">

                            A Link In Bio Tool For Everyone...
                            {/* A single place to store all your links... */}
                        </p>

                        <p className=" text-center text-black/90">
                            <span className="font-bold">mLinks </span>
                            keep all your links in one convenient place. 
                            
                            Whether it’s social profiles, portfolios, or favorite websites, share them all with just a single URL
                        </p>
                    </div>

                    {/* Continue with Google Button */}
                    <button
                        onClick={handleLogin}
                        className=" border border-black/90 flex flex-row items-center gap-3 bg-white hover:bg-black/10 cursor-pointer text-black/90 font-semibold py-3 px-8 rounded-4xl shadow-md transition duration-200
                        max-[345px]:text-sm"
                    >
                        <img
                            src="https://www.svgrepo.com/show/355037/google.svg"
                            alt="Google logo"
                            className="w-6 h-6 bg-white rounded-full p-1"
                        />
                        Continue with Google
                    </button>

                </div>

                {/* Right Section */}
                <div className="max-[1056px]:hidden flex flex-1 items-center justify-center">
                    <img
                        src={showImg}
                        alt="show"
                        className=" max-h-152 w-auto object-contain"
                    />
                </div>

            </div>



            {/* Footer */}
            <footer className="bg-white/90 border-t border-black/90 text-center text-md font-semibold text-black/90 py-4">
                &copy;2025 mLinks. All rights reserved.
            </footer>

        </div>

    );
}