import { useEffect, useState } from "react"
import Btn from "./components/Btn"
import Card from "./components/Card"
import { ThemeProvider } from "./context/theme"

function App() {
  const [themeMode, setMode] = useState("light")
  const darkMode = () => {
    setMode("dark")
  }
  const lightMode = () => {
    setMode("light")
  }
  useEffect(() => {
    document.querySelector("html").classList.remove("light", "dark")
    document.querySelector("html").classList.add(themeMode)
  }, [themeMode])
  return (
    <>
      <ThemeProvider value={{ themeMode, darkMode, lightMode }}>
        <div className="flex flex-wrap min-h-screen items-center">
          <div className="w-full">
            <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
              <Btn />
            </div>

            <div className="w-full max-w-sm mx-auto">
              <Card />
            </div>
          </div>
        </div>
      </ThemeProvider>
    </>
  )
}

export default App
