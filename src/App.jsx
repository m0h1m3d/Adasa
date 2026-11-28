
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Laytout from './Pages/Laytout'
import Home from './Pages/Home'
import Blog from './Pages/Blog'
import About from './Pages/About'
import NotFound from './Pages/NotFound'

function App() {
  const routes = createBrowserRouter([
    {path: '', element: <Laytout />, children: [
      {index: true, element: <Home />},
      {path: 'home', element: <Home />},
      {path: 'blog', element: <Blog />},
      {path: 'about', element: <About/>},
      {path: '*', element: <NotFound />}
    ]}
  ])

  return (
    <>
      <RouterProvider router={routes} />
    </>
  )
}

export default App
