
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Laytout from './Pages/Laytout'
import Home from './Pages/Home'
import Blog from './Pages/Blog'
import About from './Pages/About'
import NotFound from './Pages/NotFound'
import SingleArticle from './Pages/SingleArticle'
import Privacy from './Pages/Privacy'
import Terms from './Pages/Terms'

function App() {
  const routes = createBrowserRouter([
    {path: '', element: <Laytout />, children: [
      {index: true, element: <Home />},
      {path: 'home', element: <Home />},
      {path: 'blog', element: <Blog />},
      {path: 'About', element: <About />},
      {path: 'privacy', element: <Privacy />},
      {path: 'terms', element: <Terms />},
      {path: '/blog/:id', element: <SingleArticle />},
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
