import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import AdminLayout from './layouts/AdminLayout';
import Login from './pages/Login';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Categories from './pages/Categories';
import Inventory from './pages/Inventory';
import Orders from './pages/Orders';
import Reviews from './pages/Reviews';
import Settings from './pages/Settings';
import ApiManagement from './pages/ApiManagement';
import ComingSoon from './pages/ComingSoon';
import { Spinner } from './components/UI';
function Protected(){const {isAuthenticated,checking}=useAuth();if(checking)return <div className="screen-loading"><Spinner label="Verifying your session…"/></div>;return isAuthenticated?<AdminLayout/>:<Navigate to="/admin/login" replace/>}
function LoginRoute(){const {isAuthenticated}=useAuth();return isAuthenticated?<Navigate to="/admin/dashboard" replace/>:<Login/>}
function AppRoutes(){return <Routes><Route path="/" element={<Home/>}/><Route path="/admin/login" element={<LoginRoute/>}/><Route path="/login" element={<LoginRoute/>}/><Route path="/admin" element={<Protected/>}><Route index element={<Navigate to="dashboard" replace/>}/><Route path="dashboard" element={<Dashboard/>}/><Route path="products" element={<Products/>}/><Route path="categories" element={<Categories/>}/><Route path="inventory" element={<Inventory/>}/><Route path="orders" element={<Orders/>}/><Route path="reviews" element={<Reviews/>}/><Route path="settings" element={<Settings/>}/><Route path="api" element={<ApiManagement/>}/><Route path="customers" element={<ComingSoon type="customers"/>}/><Route path="payments" element={<ComingSoon type="payments"/>}/><Route path="analytics" element={<ComingSoon type="analytics"/>}/><Route path="marketing" element={<ComingSoon type="marketing"/>}/><Route path="help" element={<ComingSoon type="help"/>}/></Route><Route path="*" element={<Navigate to="/" replace/>}/></Routes>}
export default function App(){return <BrowserRouter><AuthProvider><AppRoutes/></AuthProvider></BrowserRouter>}
