# DocIngest Prototype

This project contains the React implementation of the Marsh DocIngest screens.

## Screens Implemented

1.  **Dictionary Management** (`/dictionary`)
    *   Sidebar navigation, schema field table.
2.  **Extraction Configuration** (`/config`)
    *   Modal view for document extraction setup.
3.  **Dashboard** (`/dashboard`)
    *   Overview statistics and recent documents.
4.  **Review Interface** (`/review`)
    *   Split-pane document viewer and extraction form.

## Tech Stack

*   React
*   Vite
*   Tailwind CSS v4
*   React Router DOM

## Setup & Run

1.  Install dependencies:
    ```bash
    npm install
    ```

2.  Run development server:
    ```bash
    npm run dev
    ```

3.  Build for production:
    ```bash
    npm run build
    ```

## Navigation

Start the app and use the Home page to navigate to different screens. A hidden developer navigation bar is also available at the top center of the screen (hover to reveal) to switch between screens easily.
