const axios = require('axios');

const API_KEY = process.env.WAKATIME_API_KEY;
const BASE_URL = process.env.WAKATIME_API_BASE_URL || 'https://wakatime.com/api/v1';

/**
 * Fetches detailed coding durations for the specified day and optional project/user.
 * * We now use HTTP Basic Authentication, passing the API Key as the username.
 * * @param {string} date - The required date in YYYY-MM-DD format.
 * @param {string} user - WakaTime user slug. 'current' is used for the authenticated user.
 * @param {string} project - Optional project name filter.
 * @returns {Promise<object>} - The raw durations data.
 */
const fetchWakaTimeDurations = async (date, user = 'current', project = null) => {
    let url = `${BASE_URL}/users/${user}/durations?date=${date}`;

    if (project) {
        url += `&project=${encodeURIComponent(project)}`;
    }

    if (!API_KEY) {
        throw new Error("WAKATIME_API_KEY is not configured in .env file.");
    }
    
    // Ensure the key is trimmed just in case, though it should be clean now
    const cleanApiKey = API_KEY.trim();

    try {
        const response = await axios.get(url, {
            // 👇 SWITCHED TO HTTP BASIC AUTHENTICATION 👇
            // Axios automatically Base64-encodes the username:password pair.
            // For WakaTime, the API Key is the username, and the password is an empty string.
            auth: {
                username: cleanApiKey,
                password: '' 
            },
        });

        return response.data;
    } catch (error) {
        console.error('WakaTime Durations Fetch Error:', error.message);
        
        if (error.response && error.response.status === 401) {
             throw new Error("WakaTime API Error: 401 Unauthorized. Double-check your Personal Access Token in the .env file.");
        }
        
        if (error.response && error.response.data) {
             throw new Error(`WakaTime API Error: ${error.response.data.errors || 'Authentication or network issue'}`);
        }
        throw new Error('Failed to fetch durations data from WakaTime API.');
    }
};

module.exports = {
    fetchWakaTimeDurations,
};