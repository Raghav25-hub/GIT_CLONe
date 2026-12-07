import React from 'react'

function Slidebar() {
    return (
        <div className='min-h-screen w-1/4 border-r border-[#30363d] px-4'>
            {/* TOP */}
            <div >
                <div className='flex gap-1 py-2 items-center hover: '>
                    <span className="material-symbols-outlined text-gray-400"
                        style={{ fontVariationSettings: "'FILL' 0" }}>
                        home
                    </span>
                    <h2>Home</h2>
                </div>

                <div className='flex  gap-1 py-1 items-center mb-10'>
                    <span className="material-symbols-outlined text-gray-400"
                        style={{ fontVariationSettings: "'FILL' 0" }}>
                        language
                    </span>
                    <h2>Feed</h2>
                </div>
                <hr/>
            </div>

            {/* Bottom */}
            <div>
                <h3 className='text-sm py-1 text-gray-400'>Top repositories</h3>
            </div>

        </div >
    )
}

export default Slidebar
