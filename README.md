# Programmatic Video with Remotion - Exercise 10

This project uses [Remotion](https://www.remotion.dev/) to produce personalized welcome videos programmatically.

## Overview

Instead of manually editing 30+ videos in Adobe After Effects, we define a single React component template and render unique variations for each guest name automatically.

## The Scalable Pipeline

1. **Template** - `WelcomeVideo` component takes a `guestName` prop
2. 2. **Compositions** - `Root.tsx` maps 30 guest names into individual Remotion compositions
   3. 3. **Batch Render** - `render-all.mjs` bundles and renders all 30 videos to `./out/`
     
      4. ## Getting Started
     
      5. ```bash
         npm install
         npx remotion studio
         ```

         ## Render a single video

         ```bash
         npx remotion render WelcomeVideo out/welcome.mp4
         ```

         ## Render with a custom name (parametric rendering)

         ```bash
         npx remotion render WelcomeVideo --props='{"guestName":"YourName"}' out/welcome-custom.mp4
         ```

         ## Render all 30 guest videos

         ```bash
         node render-all.mjs
         ```

         ## Project Structure

         ```
         my-video/
           src/
             Root.tsx              - Defines all compositions (30 guest names)
             index.ts              - Entry point with registerRoot
             WelcomeVideo/
               WelcomeVideo.tsx    - Animated welcome video component
           render-all.mjs          - Batch render script for all guests
           remotion.config.ts      - Remotion configuration
           package.json
           tsconfig.json
         ```

         ## Technology

         - **Remotion** - React framework for programmatic video
         - - **React + TypeScript** - Component-based template
           - - **Parametric Rendering** - Override props per render for scalable production
