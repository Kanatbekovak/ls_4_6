
import {createBrowserRouter} from 'react-router-dom'
import {Home} from '../pages/home.jsx'
import {Products} from '../pages/products.jsx'
import { Profile } from '../pages/profile.jsx'
import {LayoutApp} from './layout.jsx'
import {ProductDetail} from '../pages/productdetail.jsx'

export const router = createBrowserRouter([
    {

        element: <LayoutApp/>,
        children: [
            {
                path:'/',
                element: <Home/>
            },
            {
                path:'/products',
                element: <Products/>
            },
            {
                path:'/products/:id',
                element: <ProductDetail/>
            },
            {
                path:'/profile',
                element: <Profile/>
            }
        ]
    }
])