# Weather Search Lab

React and Vite coursework for searching current OpenWeather conditions by city, switching temperature units, and revisiting the five most recent successful searches. Original Git history credits VERGICROCKY.

Run `npm ci` and `npm run dev` with Node 22. Copy `.env.example` to `.env.local` and set `VITE_OPENWEATHER_API_KEY` before searching. Vite exposes this value to the browser. Use your own restricted development key and rotate a key previously included in source if it is active. A shared hosted version would need a server-side provider integration.

Run `npm run lint` and `npm run build` for static checks. Live forecast retrieval requires an OpenWeather account and network access.
