import { RouterProvider } from 'react-router'
import { AppProvider } from './store/AppContext'
import { ToastContainer } from './components/Toast'
import { router } from './routes'

export default function App() {
  return (
    <AppProvider>
      <RouterProvider router={router} />
      <ToastContainer />
    </AppProvider>
  )
}
