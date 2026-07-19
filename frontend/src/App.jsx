import { RouterProvider } from "react-router"
import { router } from "./app.router.jsx"
import { AuthProvider } from "./features/auth/auth.context.jsx"
import { InterviewProvider } from "./features/ai/interview.context.jsx"
import { ErrorProvider } from "./features/auth/error.context.jsx"
import ErrorBoundary from "./components/ErrorBoundary.jsx"
import ProductionErrorBoundary from "./components/ProductionErrorBoundary.jsx"

function App() {

  return (
    <ErrorProvider>
      <ProductionErrorBoundary>
        <AuthProvider>
          <InterviewProvider>
            <ErrorBoundary />
            <RouterProvider router={router} />
          </InterviewProvider>
        </AuthProvider>
      </ProductionErrorBoundary>
    </ErrorProvider>
  )
}

export default App