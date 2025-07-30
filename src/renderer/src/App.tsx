import { ModeToggle } from './components/common/mode-toggle'
import { Button } from './components/ui/button'

function App(): React.JSX.Element {
  return (
    <div className="h-screen bg-background text-foreground flex flex-col">
      {/* Title Bar */}
      <div className="flex items-center justify-between px-4 py-2 border-b bg-muted/30">
        <h1 className="text-sm font-medium">Electron App</h1>
        <ModeToggle />
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">
        <div className="max-w-md">
          <h2 className="text-lg font-semibold mb-2">Welcome</h2>
          <p className="text-sm text-muted-foreground mb-4">
            Your Electron app is ready. Built with React, TypeScript, and Tailwind CSS.
          </p>
          <Button>Get Started</Button>
        </div>
      </div>
    </div>
  )
}

export default App
