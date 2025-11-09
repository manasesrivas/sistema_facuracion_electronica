import { Routes, Route } from 'react-router-dom';
import { Home, ProductHomePage, ProductFormPage, ClientHomePage, ClientFormPage, SaleHomePage } from '../index'

export const AppRoutes = () => {
    return (
        <Routes>
            <Route path='/' element={ <Home /> } />

            <Route path='/clients' element={ <ClientHomePage /> } />
            <Route path='/client/add' element={ <ClientFormPage /> } />
            <Route path='/client/:id' element={ <ClientFormPage /> } />
            
            <Route path='/products' element={ <ProductHomePage /> } />
            <Route path='/product/add' element={ <ProductFormPage /> } />
            <Route path='/product/:id' element={ <ProductFormPage /> } />

            <Route path='/sales' element={ <SaleHomePage /> } />
        </Routes>
    )

}