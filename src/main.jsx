import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Shop from './components/Shop.jsx'
import Cart from './components/Cart.jsx'
import { Provider } from 'react-redux'
import shopEaseStore from './store/index.js'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App/>,
    children: [
      {
        path: "/",
        element: <Shop/>
      },

      {
        path: "/cart",
        element: <Cart/>
      }
    ]
  }
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={shopEaseStore}>
        <RouterProvider router={router}/>
    </Provider>
  </React.StrictMode>,
)
