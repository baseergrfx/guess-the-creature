import React, { useState, useEffect } from 'react';
import GameCard from './components/GameCard';
import Options from './components/Options';
import ScoreBoard from './components/ScoreBoard';
import { fetchCreature } from './services/GameService';
import { Loader2, ArrowRight } from 'lucide-react';

function App() {
    const [creature, setCreature] = useState(null);
    const [loading, setLoading] = useState(true);
    const [score, setScore] = useState(0);
    const [round, setRound] = useState(1);
    const [gameState, setGameState] = useState('playing'); // playing, correct, wrong
    const [feedback, setFeedback] = useState('');

    const loadNewCreature = async () => {
        setLoading(true);
        setGameState('playing');
        setFeedback('');
        try {
            const data = await fetchCreature();
            setCreature(data);
        } catch (error) {
            console.error("Failed to load creature", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadNewCreature();
    }, []);

    const handleGuess = (selectedOption) => {
        if (!creature) return;

        if (selectedOption === creature.correctAnswer) {
            setScore(s => s + 10);
            setGameState('correct');
            setFeedback("🎉 Amazing! You cracked it!");
        } else {
            setGameState('wrong');
            setFeedback(`😅 Oops! The correct answer was: ${creature.correctAnswer}`);
        }
    };

    const handleNext = () => {
        setRound(r => r + 1);
        loadNewCreature();
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/30 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/30 rounded-full blur-[100px]"></div>
            </div>

            <ScoreBoard score={score} round={round} />

            <h1 className="text-4xl md:text-6xl font-extrabold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-purple-300 drop-shadow-lg">
                Guess the Creature
            </h1>

            {loading ? (
                <div className="flex flex-col items-center gap-4">
                    <Loader2 className="animate-spin w-12 h-12 text-white/50" />
                    <p className="text-white/50 animate-pulse">Summoning a creature...</p>
                </div>
            ) : (
                <>
                    {creature && (
                        <>
                            <GameCard description={creature.description} />

                            {gameState === 'playing' ? (
                                <Options
                                    options={creature.options}
                                    onGuess={handleGuess}
                                    disabled={false}
                                />
                            ) : (
                                <div className="mt-8 flex flex-col items-center w-full max-w-md animate-fade-in-up">
                                    <div className={`
                    p-6 rounded-xl w-full text-center border mb-6
                    ${gameState === 'correct'
                                            ? 'bg-green-500/20 border-green-400/50 text-green-200'
                                            : 'bg-red-500/20 border-red-400/50 text-red-200'
                                        }
                  `}>
                                        <p className="text-xl font-bold">{feedback}</p>
                                    </div>

                                    <button
                                        onClick={handleNext}
                                        className="flex items-center gap-2 px-8 py-3 bg-white text-indigo-900 rounded-full font-bold hover:bg-indigo-50 transition-colors shadow-lg hover:shadow-xl hover:-translate-y-1 transform duration-200"
                                    >
                                        Next Creature <ArrowRight size={20} />
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </>
            )}
        </div>
    );
}

export default App;
