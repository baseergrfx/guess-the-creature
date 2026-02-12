// Mock data for initial testing
const MOCK_CREATURES = [
    {
        id: 1,
        description: "It has the wings of a bat, the tail of a fish, and glows in the dark.",
        components: ["Bat Wings", "Fish Tail", "Bioluminescence"],
        options: ["Bat + Fish + Firefly", "Eagle + Shark + Torch", "Dragon + Whale + Lamp", "Bat + Fish + Glow Stick"],
        correctAnswer: "Bat + Fish + Firefly"
    },
    {
        id: 2,
        description: "A creature with the mane of a lion, the trunk of an elephant, and the scales of a snake.",
        components: ["Lion Mane", "Elephant Trunk", "Snake Scales"],
        options: ["Lion + Elephant + Snake", "Tiger + Rhino + Lizard", "Bear + Hippo + Crocodile", "Lion + Mammoth + Dragon"],
        correctAnswer: "Lion + Elephant + Snake"
    },
    {
        id: 3,
        description: "Imagine a bird with glass feathers, a beak made of ruby, and claws of steel.",
        components: ["Glass Feathers", "Ruby Beak", "Steel Claws"],
        options: ["Crystal Phoenix", "Jewel Raptor", "Mecha-Bird", "Glass + Ruby + Steel Bird"],
        correctAnswer: "Glass + Ruby + Steel Bird"
    }
];

export const fetchCreature = async () => {
    // Simulate API delay
    return new Promise((resolve) => {
        setTimeout(() => {
            const random = MOCK_CREATURES[Math.floor(Math.random() * MOCK_CREATURES.length)];
            resolve(random);
        }, 800);
    });
};
