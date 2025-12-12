import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "https://soccer.highlightly.net";
const API_KEY = import.meta.env.VITE_API_KEY || "";
const LEAGUE_ID = import.meta.env.VITE_LEAGUE_ID || 33973;
const SEASON = import.meta.env.VITE_SEASON || 2024;

const buildUrl = (path) => {
  // ensure no double slashes
  return `${API_URL.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
};

export const getStandings = async () => {
  try {
    const response = await axios.get(buildUrl("standings"), {
      params: {
        leagueId: Number(LEAGUE_ID),
        season: Number(SEASON),
      },
      headers: {
        "x-rapidapi-key": API_KEY,
      },
    });

    return response.data;
  } catch (error) {
    console.error("getStandings error:", error?.response?.data || error.message || error);
    return null;
  }
};

export const getMatch = async (date) => {
  try {
    const response = await axios.get(buildUrl("matches"), {
      params: {
        leagueId: Number(LEAGUE_ID),
        date: date,
        timezone: "Asia/Jakarta",
        limit: 10,
        offset: 0,
      },
      headers: {
        "x-rapidapi-key": API_KEY,
      },
    });

    return response.data;
  } catch (error) {
    console.error("getMatch error:", error?.response?.data || error.message || error);
    return null;
  }
};
