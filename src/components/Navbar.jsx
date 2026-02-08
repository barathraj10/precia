import React, { useState } from 'react';
import logo from '../assets/logo.png';
import {Menu} from 'lucide-react';

const Navbar = ({ selectedMetal, setSelectedMetal }) => {
    const [isSidebar, setIsSidebar]=useState(false);

    
    const metals = [
        {
            id: 'gold',
            name: 'Gold',
            color: 'text-yellow-200',
            bg: 'bg-yellow-400/30',
            border: 'border-yellow-500',
            shadow: 'shadow-yellow-500/50',
            bgGlow: 'shadow-yellow-500/20'
        },
        {
            id: 'silver',
            name: 'Silver',
            color: 'text-gray-300',
            bg: 'bg-gray-400/30',
            border: 'border-white-400',
            shadow: 'shadow-gray-400/50',
            bgGlow: 'shadow-gray-400/20'
        },
        {
            id: 'platinum',
            name: 'Platinum',
            color: 'text-teal-200',
            bg: 'bg-teal-400/30',
            border: 'border-teal-400',
            shadow: 'shadow-teal-400/50',
            bgGlow: 'shadow-teal-400/20'
        },
    ];

    return (
        <div className="min-h-screen">
            {isSidebar&&
                <div onClick={()=>setIsSidebar(false)}
                    className='backdrop-blur-sm bg-black/30 fixed inset-0 z-40 lg:hidden'/>
            }
            <nav className='lg:hidden flex w-[100dvw]  backdrop-blur-md z-30 bg-white/10 fixed justify-between p-3'>
                <h1 className='text-3xl text-yellow-400 font-bold '>Precia</h1>
                <button onClick={()=>setIsSidebar(true)} className='text-white'><Menu></Menu></button>
            </nav>
            
            <div
  className={`
    fixed lg:static top-0 left-0 z-50
    min-h-screen w-64
    bg-white/20 backdrop-blur-md border-r border-white/10
    p-6 pt-15 lg:pt-6 flex flex-col gap-8
    transform transition-transform duration-300
    ${isSidebar ? 'translate-x-0' : '-translate-x-full'}
    lg:translate-x-0
  `}
>
            <div className="flex items-center gap-3 px-2">
                <img src={logo} alt="Precia Logo" className="w-10 h-10 object-contain" />
                <h1 className="text-2xl font-bold bg-gradient-to-r from-yellow-200 to-yellow-500 bg-clip-text text-transparent">
                    Precia
                </h1>
            </div>
            <div className="flex flex-col gap-4">
                {metals.map((metal) => {
                    const isSelected = selectedMetal === metal.id;
                    return (
                        <button
                            key={metal.id}
                            onClick={() => {setSelectedMetal(metal.id); setIsSidebar(false)}}
                            className={`group relative h-24 w-full rounded-xl transition-all duration-300 overflow-hidden border ${isSelected
                                ? `${metal.bg} border-black/60 ${metal.bgGlow}`
                                : `bg-transparent border-white hover:border-white/30 hover:${metal.bg}`
                                }`}
                        >
                            {/* Foreground Text */}
                            <div className="absolute top-4 left-4 z-10">
                                <span className={`text-xl font-bold tracking-widest uppercase transition-colors duration-300 ${isSelected ? metal.color : 'text-gray-300 group-hover:text-gray-30'
                                    }`}>
                                    {metal.name}
                                </span>
                            </div>

                            {/* Background Stylized Ingots */}
                            <div className={`absolute bottom-[-10%] right-[-10%] opacity-30 transition-all duration-500 transform ${isSelected ? 'opacity-100 scale-110' : 'group-hover:opacity-80 group-hover:scale-105'
                                }`}>
                                <div className="relative w-24 h-24">
                                    {/* Ingot 1 (Bottom) */}
                                    <div className={`absolute bottom-0 right-0 w-20 h-8 border border-white/10 bg-gradient-to-br from-white/20 to-transparent backdrop-blur-sm -skew-x-12 transform translate-y-2 translate-x-2 transition-all duration-300 
                                        ${isSelected ? `${metal.border} ${metal.shadow} ${metal.bg}` : `group-hover:${metal.border} group-hover:${metal.shadow} group-hover:${metal.bg}`}`}></div>

                                    {/* Ingot 2 (Middle) */}
                                    <div className={`absolute bottom-3 right-2 w-20 h-8 border border-white/10 bg-gradient-to-br from-white/25 to-transparent backdrop-blur-sm -skew-x-12 transition-all duration-300 delay-75 
                                        ${isSelected ? `${metal.border} ${metal.shadow} ${metal.bg}` : `group-hover:${metal.border} group-hover:${metal.shadow} group-hover:${metal.bg}`}`}></div>

                                    {/* Ingot 3 (Top) */}
                                    <div className={`absolute bottom-6 right-4 w-20 h-8 border border-white/10 bg-gradient-to-br from-white/30 to-transparent backdrop-blur-sm -skew-x-12 transition-all duration-300 delay-100 
                                        ${isSelected ? `${metal.border} ${metal.shadow} ${metal.bg}` : `group-hover:${metal.border} group-hover:${metal.shadow} group-hover:${metal.bg}`}`}></div>
                                </div>
                            </div>
                        </button>
                    );
                })}
            </div>

            <div className="mt-auto text-xs text-center text-gray-500">
                <p>Real-time Market Data</p>
                <p className="mt-1">v1.1.1</p>
            </div>
        </div>
        </div>
    );
};

export default Navbar;
