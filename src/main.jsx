// Import StrictMode to help catch potential problems during development.
import { StrictMode } from "react"

// Import createRoot to render the React app into the DOM (React 18+ API).
import { createRoot } from "react-dom/client"

// Import the root App component.
import App from "./App"

// Import global styles for the whole application.
import "./index.css"

// Find the HTML element with id="root" (defined in index.html)
// and render the React application inside it.
createRoot(document.getElementById("root")).render(
    // StrictMode wraps the app to enable extra checks/warnings in development.
    <StrictMode>
        {/* Render the main App component */}
        <App />
    </StrictMode>
)