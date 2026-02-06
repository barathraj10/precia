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
        <div className={`backdrop-blur-sm rounded-3xl p-8 border border-white/10 max-w-4xl mx-auto`}>
            <div className="flex justify-between items-start mb-8">
                <div>
                    <h2 className={`text-6xl font-black tracking-tighter mb-2 ${color}`}>
                        {name}
                    </h2>
                    <p className="text-gray-400 text-md uppercase tracking-widest">Live Spot Price</p>
                </div>
                <div className="text-right">
                    <div className={`${loading ? 'text-2xl text-gray-300' : 'text-5xl text-white'} font-mono font-bold mb-2`}>
                        {loading ? 'Loading...' : price}<span className='text-gray-100 text-lg'>/gm</span>
                    </div>
                    <div className={`text-xl font-medium px-4 py-1 my-2 rounded-full inline-block ${change >= 0 ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                        }`}>
                        {loading ? '...' : change}%
                    </div>
                </div>
            </div>

            {/* Placeholder for chart */}


            <div className="grid grid-cols-3 gap-6 mt-8">
                {['24h High', '24h Low', 'Volume'].map((stat) => (
                    <div key={stat} className="bg-black/20 p-4 rounded-xl border border-white/5">
                        <p className="text-gray-500 text-sm mb-1">{stat}</p>
                        <p className="text-xl font-semibold text-white">---</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Element;