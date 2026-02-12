import React from 'react';
import { Trophy } from 'lucide-react';

const ScoreBoard = ({ score, round }) => {
    return (
        <div className="absolute top-4 right-4 flex items-center gap-4 bg-black/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
            <div className="flex items-center gap-2">
                <span className="text-gray-300 text-sm">Round</span>
                <span className="font-bold">{round}</span>
            </div>
            <div className="h-4 w-px bg-white/20"></div>
            <div className="flex items-center gap-2 text-yellow-300">
                <Trophy size={16} />
                <span className="font-bold">{score}</span>
            </div>
        </div>
    );
};

export default ScoreBoard;
