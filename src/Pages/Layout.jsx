import React, { useState } from 'react'
import { NavLink, Outlet } from 'react-router'
import logo from "../assets/images/Logo (17).png"
import Drawer from '../components/Drawer'
import { MenuIcon, X } from 'lucide-react'
import face from "../assets/icons/Vector (46).png"
import twitter from "../assets/icons/Vector (47).png"
import youtube from "../assets/icons/youtube (1).png"
import inst from "../assets/icons/instagram (2).png"
import lin from "../assets/icons/Vector (48).png"

const footerData = [
  {
    title: "Buy",
    links: ["Apartment in Dubai", "House in Dubai", "Apartments in Dubai", "Loft in Dubai", "Penthouse in Dubai", "Villa in Dubai"]
  },
  {
    title: "Services",
    links: ["Property management in Dubai, UAE", "Sell property in Dubai, UAE", "Rent property in Dubai, UAE", "Investments in Dubai, UAE", "Real estate for cryptocurrency in Dubai", "Moving to Dubai, UAE"]
  },
  {
    title: "Information",
    links: ["Video", "Podcasts", "Laws", "Questions and answers", "Books", "Articles"]
  },
  {
    title: "About company",
    links: ["Jobs", "Story", "Licenses", "Why are we", "Real estate agency"]
  }
];

export const Layout = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isBuyOpen, setIsBuyOpen] = useState(true);

    return (
        <>
            <header className='max-w-360 m-auto py-5 bg-[#272727] text-white'>
                <nav className='flex gap-5 items-center lg:px-0 px-3 justify-between'>
                    <NavLink to={'/'}><img src={logo} alt="DubaiRealty Logo" /></NavLink>

                    <div className='lg:flex hidden items-center gap-10'>
                        <div>
                            <Drawer />
                        </div>
                        <NavLink className={({ isActive }) => isActive ? "text-[#FCD54C] underline" : "text-[white]"} to={'/BLOG'}>BLOG</NavLink>
                        <div className='cursor-pointer'>ABOUT</div>
                        <NavLink className={({ isActive }) => isActive ? "text-[#FCD54C] underline" : "text-[white]"} to={'/Contact'}>CONTACT</NavLink>
                    </div>

                    <div className='lg:flex hidden items-center gap-7'>
                        <button className='bg-[#FCD54C] text-[black] py-1.5 px-4 rounded-2xl font-medium'>Book a consultation</button>

                        <div className='flex items-center gap-3'>
                            <p className='text-[#FCD54C] cursor-pointer'>EN</p>
                            <p className='text-gray-400 cursor-pointer'>RU</p>
                        </div>

                        <h1>+7 (212) 674-25-10</h1>
                    </div>

                    <MenuIcon
                        className='lg:hidden block cursor-pointer text-white'
                        onClick={() => setIsMenuOpen(true)}
                    />
                </nav>
            </header>

            <div className={`fixed inset-0 bg-[#242424] text-white z-50 flex flex-col justify-between p-6 transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'} lg:hidden`}>

                <div className='flex justify-between items-start'>
                    <img src={logo} alt="DubaiRealty Logo" className="h-10 object-contain" />
                    <X
                        className='cursor-pointer text-white w-6 h-6'
                        onClick={() => setIsMenuOpen(false)}
                    />
                </div>

                <div className='flex flex-col gap-6 mt-10 overflow-y-auto pr-2'>
                    <div>
                        {isBuyOpen && (
                            <Drawer />
                        )}
                    </div>

                    <NavLink
                        onClick={() => setIsMenuOpen(false)}
                        className='text-white text-3xl font-semibold tracking-wider uppercase hover:text-[#FCD54C]'
                        to={'/BLOG'}
                    >
                        BLOG
                    </NavLink>

                    <div
                        onClick={() => setIsMenuOpen(false)}
                        className='text-white text-3xl font-semibold tracking-wider uppercase cursor-pointer hover:text-[#FCD54C]'
                    >
                        ABOUT
                    </div>

                    <NavLink
                        onClick={() => setIsMenuOpen(false)}
                        className='text-white text-3xl font-semibold tracking-wider uppercase hover:text-[#FCD54C]'
                        to={'/Contact'}
                    >
                        CONTACT
                    </NavLink>
                </div>

                <div className='flex flex-col items-center gap-6 mt-auto pt-6 border-t border-zinc-800'>
                    <button className='w-full bg-[#FCD54C] text-black py-3 px-6 font-semibold uppercase text-xs tracking-wider rounded-none max-w-xs'>
                        Book a consultation
                    </button>

                    <h2 className='text-lg font-light tracking-wide text-white'>+7 (212) 674-25-10</h2>

                    <div className='flex items-center gap-4 text-xs font-semibold tracking-widest'>
                        <span className='text-[#FCD54C] cursor-pointer'>EN</span>
                        <span className='text-zinc-500 cursor-pointer hover:text-white'>RU</span>
                    </div>
                </div>

            </div>

            <div>
                <Outlet />
            </div>

            <footer className="w-full  bg-[#1E1E1E] text-white pt-16 pb-8 border-t border-zinc-800 font-sans">

                <div className="max-w-360 mx-auto px-6">
                <img className='m-auto py-10' src={logo} alt="" />


                    <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-16">
                        {footerData.map((section, idx) => (
                            <div key={idx} className="flex flex-col gap-4">
                                <h3 className="text-sm font-medium tracking-wider text-zinc-300">{section.title}</h3>
                                <ul className="flex flex-col gap-3">
                                    {section.links.map((link, linkIdx) => (
                                        <li key={linkIdx}><a href="#" className="text-xs text-zinc-400 hover:text-[#FCD54C] transition-colors duration-200">{link}</a></li>
                                    ))}
                                </ul>
                            </div>
                        ))}

                        <div className="flex flex-col gap-4 col-span-2 md:col-span-1">
                            <h3 className="text-sm font-medium tracking-wider text-zinc-300">Contact</h3>
                            <p className="text-xs text-zinc-400 leading-relaxed">964 Worthington Drive<br />Dubai, UAE</p>
                            <a href="mailto:dubairealty@mail.com" className="text-xs text-zinc-400 hover:text-[#FCD54C] transition-colors mt-2">dubairealty@mail.com</a>
                            <button className="bg-[#FCD54C] text-black text-xs font-semibold py-3 px-4 mt-4 transition-transform active:scale-95 max-w-45">Book a consultation</button>
                        </div>
                    </div>

                    <div className="border-t border-zinc-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
                        <p className="text-xs text-zinc-500">Copyright © 2022 Dubai Realty</p>
                        <div className="flex items-center gap-5 text-zinc-400">
                            <img src={face} alt="" />
                            <img src={twitter} alt="" />
                            <img src={youtube} alt="" />
                            <img src={inst} alt="" />
                            <img src={lin} alt="" />
                        </div>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Layout