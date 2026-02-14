import { getHours } from 'date-fns';

// export const isNightTime = () => {
//     const hour = getHours(new Date());
//     // Active between 21:00 (9PM) and 3:00 (3AM)
//     // 9PM is 21. 3AM is 3.
//     // So valid if hour >= 21 OR hour < 3.
//     return hour >= 21 || hour < 3;
// };
export const isNightTime = () => true; // Always night for dev
