const adjectives = [
    "Velvet", "Lunar", "Stardust", "Midnight", "Cosmic", "Silent", "Drifting",
    "Glowing", "Ethereal", "Nobody's", "Wandering", "Hollow", "Celestial",
    "Pale", "Obsidian", "Dreaming", "Lost", "Ancient", "Soft", "Infinite"
];

const nouns = [
    "Echo", "Traveler", "Moth", "Ghost", "Whisper", "Vessel", "Shadow",
    "Voyager", "Dust", "Spirit", "Orb", "Stranger", "Phantom", "Silence",
    "Dreamer", "Fragment", "Nebula", "Solitude", "Aurora", "Reflection"
];

export const generateNightName = () => {
    const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
    const noun = nouns[Math.floor(Math.random() * nouns.length)];
    return `${adj} ${noun}`;
};

export const generateConstellationId = () => {
    // Simple random ID for constellation/avatar seed
    return Math.random().toString(36).substring(2, 8);
}
