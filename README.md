# DnD-Frontend

This repository has the code for the frontend of a Dungeons & Dragons character creator and database I am making as a personal project with React. It uses data from the official Dungeons & Dragons Player's Handbook 5th Edition 2024, translated to Spanish and with a few additions from older versions. The style of the icons and text font is pixelated, and all of the icons were made by me.

## Project Overview

- Create and customize D&D characters.
- Interact with a digital character sheet to track your stats and change them.
- Intuitive step-by-step way of creating your character.
- Database to consult data of spells, classes, items, weapons and armor with all their stats and effects.
- Currently in development to include class features and spells in the character creator.

## Tech Stack
- **Frontend:** React, Vite, Axios, deployed on Netlify
- **Backend:** Node.js, Express, Sequelize, deployed on Render
- **Database:** PostgreSQL, deployed on Render

## Status

- Character creator working without class Features and Spells.
- Database working with spells, weapons, armor and items to consult information.
- Planned to include more class information, options to update character data, level up.
- Planned to include an AI assistant to help with ideas for character backstory, personality, name, etc.

## How to run locally

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/dnd-character-creator.git
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a .env file inside the DnD folder and set a backend server url to the variable VITE_API_URL. It can be http://localhost:3000 to run locally.
4. Start server:
  ```bash
  npm run dev
  ```

5. Open http://localhost:5173 in your browser.

**Note: It is required to have the Backend server running locally to work correctly. Consult the DnD_Backend repository to get instruccions on how to run its server locally: https://github.com/F03-26/DnD_Backend**

## Author

Fernando Arévalo

Software Engineering Student @ Pontificia Universidad Católica de Chile
