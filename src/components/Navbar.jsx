import React, { useState } from 'react'
import { Link } from 'react-router'
// ...existing code...
function Navbar() {
    const [open, setOpen] = useState(false)
    const navItems = [
        { name: 'Home', href: '#' },
        { name: 'About', href: '#about' },
        { name: 'Features', href: '#features' },
        { name: 'Contact', href: '#contact' }
    ]

    return (
        <header className="bg-white shadow">
            <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
            
                    <div className="flex items-center">
                        <a href="#" className="flex items-center space-x-3">
                            <div className="w-9 h-9 rounded-md bg-indigo-600 flex items-center justify-center text-white font-semibold">
                                M
                            </div>
                            <span className="text-gray-800 font-semibold text-5lx flex gap-1"> <p className='font-bold'>Real</p> Trust</span>
                        </a>
                    </div>
                    <div className='flex items-center  gap-3'>

                        <nav className="hidden md:flex space-x-6">
                            {navItems.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    className="text-gray-600 hover:text-indigo-600 px-2 py-1 rounded-md transition"
                                >
                                    {item.name}
                                </a>
                            ))}
                        </nav>

                        <div className="hidden md:flex items-center space-x-3">
                            <Link
                                to="/admin"
                                className="inline-flex items-center px-4 py-2 bg-[#ff8c1a] text-white rounded-md hover:bg-indigo-700 transition"
                            >
                                admin
                            </Link>
                        </div>

                        <div className="md:hidden">
                            <button
                                onClick={() => setOpen((s) => !s)}
                                aria-expanded={open}
                                aria-label="Toggle menu"
                                className="p-2 rounded-md inline-flex items-center justify-center text-gray-600 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            >
                                {open ? (
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                ) : (
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                    </svg>
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {open && (
                    <div className="md:hidden border-t border-gray-100">
                        <div className="px-2 pt-2 pb-3 space-y-1">
                            {navItems.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    className="block px-3 py-2 rounded-md text-base text-gray-700 hover:bg-gray-50 hover:text-indigo-600"
                                    onClick={() => setOpen(false)}
                                >
                                    {item.name}
                                </a>
                            ))}
                        </div>
                        <div className="px-4 pb-4 flex items-center justify-between">
                            <Link
                                to="/admin"
                               
                                className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
                            >
                               admin
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </header>
    )
}
export default Navbar