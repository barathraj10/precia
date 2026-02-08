import React from 'react';

const Element = ({ name, price, change, color, loading }) => {
    

    const getMetalColor = (color) => {
        switch (color) {
            case 'text-yellow-400': return 'bg-yellow-400';
            case 'text-gray-300': return 'bg-gray-300';
            case 'text-teal-200': return 'bg-teal-200';
            default: return 'bg-white';
        }
    };
    return (
        <div className={`backdrop-blur-sm w-full  rounded-3xl shade p-4 md:p-8 border border-white/10 mx-auto`}>
            <div className="flex h-full  justify-between gap-3 items-start mb-8">
                <div>
                    <h2 className={`text-3xl md:text-5xl font-black tracking-tighter mb-2 ${color}`}>
                        {name}
                    </h2>
                    <p className="text-gray-400 text-xs md:text-md uppercase tracking-widest">Live Spot Price</p>
                </div>
                <div className="text-right">
                    <div className={`${loading ? 'text-xl text-gray-300' : 'text-2xl md:text-5xl text-white'} font-mono font-bold mb-2`}>
                        {loading ? 'Loading...' : price}<span className='text-gray-100 text-lg'>/gm</span>
                    </div>
                    <div className={`text-md md:text-lg font-medium px-4 py-1 my-2 rounded-full inline-block ${change >= 0 ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                        }`}>
                        {loading ? '...' : change}%
                    </div>
                </div>
            </div>

            
        </div>
    );
};

export default Element;