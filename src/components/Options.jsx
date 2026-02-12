import React from 'react';

const Options = ({ options, onGuess, disabled }) => {
    return (
        <div className="grid grid-cols-1 gap-4 mt-8 w-full max-w-md">
            {options.map((option, index) => (
                <button
                    key={index}
                    onClick={() => onGuess(option)}
                    disabled={disabled}
                    className={`
            p-4 rounded-xl text-left font-semibold transition-all duration-200
            ${disabled
                            ? 'bg-gray-700/50 cursor-not-allowed opacity-50'
                            : 'bg-white/5 hover:bg-white/20 border border-white/10 hover:border-white/30 active:scale-95'
                        }
          `}
                >
                    {option}
                </button>
            ))}
        </div>
    );
};

export default Options;
