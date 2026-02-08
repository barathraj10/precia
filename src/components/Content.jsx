import React, { useEffect, useState } from 'react';
import Element from '../pages/Element';

const API_BASE = 'https://www.goldapi.io/api';
const API_KEY = import.meta.env.VITE_API_KEY;

const API_OPTIONS = {
    method: 'GET',
    headers: {
        accept: 'application/json',
        'x-access-token': API_KEY
    }
}

const Content = ({ selectedMetal = 'gold' }) => {
    const [metalData, setMetalData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Map selected metal ID to API symbol
    const getMetalSymbol = (id) => {
        switch (id) {
            case 'gold': return 'XAU';
            case 'silver': return 'XAG';
            case 'platinum': return 'XPT';
            default: return 'XAU';
        }
    };

    const getMetalColor = (id) => {
        switch (id) {
            case 'gold': return 'text-yellow-400';
            case 'silver': return 'text-gray-300';
            case 'platinum': return 'text-teal-200';
            default: return 'text-white';
        }
    };

    useEffect(() => {
        const fetchMetalData = async () => {
            setLoading(true);
            setError(null);
            try {
                const symbol = getMetalSymbol(selectedMetal);
                const response = await fetch(`${API_BASE}/${symbol}/INR`, API_OPTIONS);

                if (!response.ok) {
                    console.log('Failed to fetch data');
                    throw new Error('Failed to fetch data');
                }

                const records = await response.json();
                console.log(records);
                setMetalData(records);
            } catch (err) {
                console.error(err);
                setError('Failed to load market data');
            } finally {
                setLoading(false);
            }
        };

        if (API_KEY) {
            console.log("API Key loaded:", API_KEY.substring(0, 4) + "...");
            fetchMetalData();
        } else {
            console.error("API Key is missing in .env");
            setError('API Key missing');
            setLoading(false);
        }
    }, [selectedMetal]);

    // Format data for display
    const formattedData = metalData ? {
        name: selectedMetal.charAt(0).toUpperCase() + selectedMetal.slice(1),
        price24k: metalData.price_gram_24k ? metalData.price_gram_24k.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '---',
        price22k: metalData.price_gram_22k ? metalData.price_gram_22k.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '---',
        price21k: metalData.price_gram_21k ? metalData.price_gram_21k.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '---',
        price18k: metalData.price_gram_18k ? metalData.price_gram_18k.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '---',
        change: metalData.chp ? metalData.chp.toFixed(2) : 0,
        color: getMetalColor(selectedMetal)
    } : {
        name: selectedMetal.charAt(0).toUpperCase() + selectedMetal.slice(1),
        price: '---',
        change: 0,
        color: getMetalColor(selectedMetal)
    };

    const {price22k, price21k, price18k}=formattedData;

    const prices={
        "22K":price22k,
        "21K":price21k,
        "18K":price18k
    }

    // if (error) {
    //     return (
    //         <div className="pt-20 text-center">
    //             <p className="text-red-400 text-xl">{error}</p>
    //             <p className="text-gray-500 mt-2">Please check your API key in .env</p>
    //         </div>
    //     );
    // }

    return (
        <div className="flex flex-col h-full gap-3 justify-center px-10 py-15 sm:py-10 ">
            <header className="mb-12 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl md:text-3xl font-bold text-white mb-2">Dashboard</h1>
                    <p className="text-gray-400 text-sm">Welcome to your precious metal portfolio tracker.</p>
                </div>
                <div className="flex items-center gap-4">
                    <span className="flex h-3 w-3 relative">
                        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${loading ? 'bg-yellow-400' : 'bg-green-400'}`}></span>
                        <span className={`relative inline-flex rounded-full h-3 w-3 ${loading ? 'bg-yellow-500' : 'bg-green-500'}`}></span>
                    </span>
                    <span className={`${loading ? 'text-yellow-400' : 'text-green-400'} font-mono text-sm`}>
                        {loading ? 'Updating...' : 'Market Open'}
                    </span>
                </div>
            </header>

            <Element className='w-full'
                name={formattedData.name}
                price={
                    formattedData.price24k
                    }
                change={formattedData.change}
                color={formattedData.color}
                loading={loading}
            />

            <h1 className='text-lg text-gray-300'>Other Prices</h1>
            <div className="flex flex-col gap-3">
                {Object.entries(prices).map(([label,value])=>(
                <div key={label} className='flex bg-white/20 p-3 rounded-lg justify-between'>
                   <p className=''>{label}</p>
                   <p className=''>₹{value}/gm</p>
                </div>
            ))}
            </div>
        </div>
    );
};

export default Content;
