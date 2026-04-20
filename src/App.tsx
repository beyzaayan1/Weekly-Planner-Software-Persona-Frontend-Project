import "./index.css"
import { ThemeProvider } from "./contexts/ThemeContext"
import Dashboard from "./pages/Dashboard"

const App = () => (
  <ThemeProvider>
    <Dashboard />
  </ThemeProvider>
)

export default App
