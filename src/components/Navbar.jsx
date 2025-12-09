import React from 'react'

export default function Navbar() {
    return (
        <header className={`flex w-full z-50 transition-all duration-300`}>
            <div className='container mx-auto px-4 py-4'>
                <div className='flex items-center justify-between'>
                    <a href='/' className='flex items-center'>
                        <span className='text-green-800 font-bold text-3xl'>
                            Cine <span className='text-white'> Mix</span>
                        </span>
                    </a>
                    <div className='flex items-center'>
                        <nav className='hidden md:flex space-x-8'>
                            <a
                                href='#'
                                className='text-white hover:text-green-500 transition-all font-medium'
                            >
                                Home
                            </a>
                            <a
                                href='#trending'
                                className='text-white hover:text-green-500 transition-all font-medium'
                            >
                                Trending
                            </a>
                            <a
                                href='#popular'
                                className='text-white hover:text-green-500 transition-all font-medium'
                            >
                                Popular
                            </a>
                            <a
                                href='#top-rated'
                                className='text-white hover:text-green-500 transition-all font-medium'
                            >
                                Top Rated
                            </a>
                        </nav>
                        <div className='hidden md:block relative search-container ml-8'>
                            <div className='relative'>
                                <input 
                                    type='text' 
                                    placeholder='Search movies.....' 
                                    className='bg-neutral-800/80 text-white px-4 py-2 rounded-full text-sm w-48 focus:w-64 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-green-500/50'
                                />
                                <svg
                                    xmlns='http://www.w3.org/2000/svg'
                                    className='h-4 w-4 absolute right-3 top-3 text-neutral-400'
                                    fill='none'
                                    viewBox='0 0 24 24'
                                >
                                    <path 
                                        stroke='currentColor'
                                        strokeLinecap='round'
                                        strokeLinejoin='round'
                                        strokeWidth={2}
                                        d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
                                    />
                                </svg>
                            </div>

                            {/* Search Result dropdown conditional rendering */}
                            <div>
                                
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}