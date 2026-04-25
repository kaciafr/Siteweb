import React from "react";
import { BiLogoBlogger } from "react-icons/bi";
import { Link } from "react-router-dom";
import Logo from "./Logo";

const Navbar = () => {
    return (
        <header className="bg-[#0d0a1a]  border-violet-800 shadow-lg flex items-center justify-around py-3 px-32 fixed top-0 left-0 w-full">

            <Link to="/">
                <span className="font-semibold text-lg flex items-center gap-3 text-blue-400">
                    <Logo className="text-6xl text" />
                    <span className="font-semibold text-2xl">KaciA</span>
                </span>
            </Link>

            <div className="flex items-center gap-5">
                <Link to="/home" className="py-1 px-3 text-lg font-light text-black hover:text-sky-300 rounded-2xl hover:bg-slate-700 transition duration-300">
                    Accueil
                </Link>
                <Link to="/projects" className="py-1 px-3 text-lg font-light text-black hover:text-sky-300 rounded-2xl hover:bg-slate-700 transition duration-300">
                    Projets
                </Link>
                <Link to="/skills" className="py-1 px-3 text-lg font-light text-black hover:text-sky-300 rounded-2xl hover:bg-slate-700 transition duration-300">
                    Compétences
                </Link>
                <Link to="/contact" className="py-1 px-3 text-lg font-light text-black hover:text-sky-300 rounded-2xl hover:bg-slate-700 transition duration-300">
                    Contact
                </Link>
            </div>
        </header>
    )
}

export default Navbar
