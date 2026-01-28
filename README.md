# Vantage // ORBITAL

**Vantage** is a high-performance, aerospace-minimalist web application designed for precision planetary coordinate location. Built by **Mutabie Canada Inc.**, it provides a "SpaceX dashboard" aesthetic while delivering accurate geocoding data.

## Features

-   **Aerospace Minimalist Design**: A serious, professional UI utilizing "Space Adverse" negative space, stark contrast, and Swiss Design typography.
-   **Precision Geocoding**: Converts human-readable addresses into decimal degree latitude/longitude coordinates using the OpenStreetMap Nominatim API.
-   **Rate Limiting**: Integrated server-side Token Bucket rate limiting to prevent abuse and DDoS attacks.
-   **Input Validation**: Strict Zod-based validation to prevent injection attacks and ensure data integrity.
-   **Responsive Bento Grid Layout**: Organized, asymmetrical grid layout optimized for F-pattern scanning and Z-pattern flow.
-   **Telemetry Visualization**: Abstract WebGL-style animations representing data processing and system status.

## Tech Stack

-   **Framework**: Next.js 14 (App Router)
-   **Language**: TypeScript
-   **Styling**: Tailwind CSS v4 (with custom semantic variables)
-   **Icons**: Lucide React
-   **Animation**: Framer Motion
-   **Validation**: Zod

## Getting Started

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/mutabie/vantage.git
    cd vantage
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Run the development server**:
    ```bash
    npm run dev
    ```

4.  **Build for production**:
    ```bash
    npm run build
    npm start
    ```

## Development & Debugging

-   **`app/actions.ts`**: Contains the server-side logic for geocoding and the rate-limiting implementation (Token Bucket).
-   **`app/page.tsx`**: The main frontend component. Search for comments starting with `//` for architectural details on the Bento Grid and state management.
-   **`app/globals.css`**: Defines the "Aerospace" theme variables (Deep Space background, Safety Orange accents, etc.).

## Credits

**Designed and Built by Mutabie Canada Inc.**
Est. 2026

## License

All rights reserved.
