# FizzFrame

This is a modern, animated, single-page landing site for "FizzFrame," a fictional functional soda brand. The site is designed to be visually engaging, with smooth animations and a dynamic theme that changes based on the selected drink flavor.

## Tech Stack

*   **Framework**: [Next.js](https://nextjs.org/) (with App Router)
*   **Language**: [TypeScript](https://www.typescriptlang.org/)
*   **UI**: [React](https://react.dev/), [ShadCN UI](https://ui.shadcn.com/)
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
*   **Generative AI**: [Genkit](https://firebase.google.com/docs/genkit)
*   **Animations**: Basic CSS transitions and a parallax scrolling effect driven by an image sequence.

## Features

*   **Parallax Hero Section**: An immersive hero section with a video-like scroll animation created from a sequence of images.
*   **Dynamic Theming**: The primary color of the site changes dynamically based on the selected soda variant (Cherry, Lime, or Grape).
*   **Component-Based Sections**: The page is built with modular React components for each section (About, Ingredients, Reviews, etc.).
*   **Responsive Design**: The layout is fully responsive and adapts to different screen sizes.
*   **Smooth Scrolling & Animations**: Sections animate into view as the user scrolls down the page.
*   **AI-Powered Content**: Includes a Genkit flow to generate marketing content for the drinks.

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

*   Node.js (v18 or later recommended)
*   npm

### Installation & Running

1.  Clone the repository.
2.  Install NPM packages:
    ```sh
    npm install
    ```
3.  Run the development server:
    ```sh
    npm run dev
    ```
4.  Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

## Project Structure

*   `src/app/page.tsx`: The main entry point for the landing page.
*   `src/components/`: Contains all the reusable React components, including individual page sections.
*   `src/lib/`: Includes utility functions and data definitions, such as `drink-variants.ts`.
*   `src/ai/`: Contains the Genkit implementation for AI-powered features.
*   `public/`: Static assets for the project.
*   `src/app/globals.css`: Global styles and Tailwind CSS configuration.
*   `tailwind.config.ts`: Tailwind CSS theme and plugin configuration.
