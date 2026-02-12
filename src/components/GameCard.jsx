import React from 'react';
import { Sparkles } from 'lucide-react';

const GameCard = ({ description }) => {
    return (
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-xl max-w-md w-full text-center transform transition-all hover:scale-105 duration-300">
            <div className="flex justify-center mb-4">
                <Sparkles className="text-yellow-300 w-12 h-12 animate-pulse" />
            </div>
            <h2 className="text-2xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-200 to-pink-200">
                Mystery Creature
            </h2>
            <p className="text-lg text-gray-100 leading-relaxed">
                {description}
            </p>
        </div>
    );
};

export default GameCard;
