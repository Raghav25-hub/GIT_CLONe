import React from 'react'

const Navbar = () => {
    return (
        <nav className='w-full h-[78px] bg-[#010409] flex items-center justify-between border-b border-[#30363d] text-white px-5'>
            <div className='flex items-center gap-4'>
                <span className="material-symbols-outlined  border-1 border-[#30363d]"> menu </span>
                <h1 className='font-bold text-lg'>Dashboard</h1>
            </div>

            <div className='flex justify-end items-center px-2 gap-3'>
                <div className='flex items-center border border-[#30363d] rounded-lg h-8 w-[277px]'>

                    <span className="material-symbols-outlined text-gray-400 px-3">
                        search
                    </span>

                    <input
                        type="text"
                        placeholder='Type / to search'
                        className='bg-transparent outline-none text-sm w-full text-white placeholder-gray-400'
                    />

                    <button className='border border-[#30363d] h-full px-2'>
                        <span className="material-symbols-outlined text-gray-400">
                            terminal
                        </span>
                    </button>

                </div>

                <button className='flex border h-8 border-[#30363d] items-center rounded-lg gap-2'>
                    <span class="material-symbols-outlined text-gray-400">
                        group
                    </span>

                    <span class="material-symbols-outlined text-gray-400">
                        arrow_drop_down
                    </span>
                </button>

                <button className='flex border h-8 border-[#30363d] items-center rounded-lg gap-2'>
                    <span class="material-symbols-outlined text-gray-400">
                        add
                    </span>

                    <span class="material-symbols-outlined text-gray-400">
                        arrow_drop_down
                    </span>
                </button >

                <button className='flex border h-8 border-[#30363d] items-center rounded-lg gap-2'>
                    <span class="material-symbols-outlined text-gray-400">
                        error
                    </span>
                </button>

                <button className='flex border h-8 border-[#30363d] items-center rounded-lg gap-2'>
                    <span class="material-symbols-outlined text-gray-400">
                        pull_request
                    </span>
                </button>

                <button className='flex border h-8 border-[#30363d] items-center rounded-lg gap-2'>
                    <span class="material-symbols-outlined text-gray-400">
                        all_inbox
                    </span>
                </button>

                <button className='flex border h-8 border-[#30363d] items-center rounded-lg gap-2'>
                    <span class="material-symbols-outlined text-gray-400">
                        inbox
                    </span>
                </button>

                <button>
                    <img
                        className='h-10 w-10 rounded-3xl'
                        src="	https://avatars.githubusercontent.com/u/214785466?v=4&size=64"
                        alt="uer"
                    >
                    </img>
                </button>
            </div>
        </nav>
    )
}

export default Navbar
