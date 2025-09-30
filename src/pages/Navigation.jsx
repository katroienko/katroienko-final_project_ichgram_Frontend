import {Routes, Route} from "react-router-dom";

import PublicRoute from "../modules/PublicRoute/PublicRoute";
import PrivateRoute from "../modules/PrivateRoute/PrivateRoute";

import LoginPage from "./LoginPage/LoginPage";
import DashboardPage from "./DashboardPage/DashboardPage";
import CategoriesPage from "./CategoriesPage/CategoriesPage";
import ProductsPage from "./ProductsPage/ProductsPage";
import OrdersPage from "./OrdersPage/OrdersPage";
import CustomersPage from "./CustomersPage/CustomersPage";
import AdminsPage from "./AdminsPage/AdminsPage";

import NotFoundPage from "./NotFoundPage/NotFoundPage";
import SigninPage from "./SigninPage/SigninPage";
import MainPage2 from "./MainPage2/MainPage2";
import InterestPage from "./InterestPage/InterestPage";
import OtherProfilePage from "./OtherProfilePage/OtherProfilePage";
import MessagesPage from "./MessagesPage/MessagesPage";
import EditProfilePage from "./EditProfilePage/EditProfilePage";
import LoginForAdminPage from "./LoginForAdminPage/LoginForAdminPage";
import DonatePage from "./DonatePage/DonatePage";
import MyProfilePage from "./MyProfilePage/MyProfilePage";
import SuccessPaymentPage from "./SuccessPaymentPage/SuccessPaymentPage";

const Navigation = ()=> {
    return (
        <Routes>
            <Route element={<PublicRoute />}>
                <Route path="/" element={<SigninPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/loginforadmin" element={<LoginForAdminPage/>} />
                {/* <Route path="/success-payment" element={<SuccessPaymentPage/>} /> */}
                {/* <Route path="*" element={<NotFoundPage />} /> */}
            </Route>
            <Route element={<PrivateRoute />}>
                <Route path="/main2" element={<MainPage2 />} />
                <Route path="/interest" element={<InterestPage />} />
                <Route path="/messages" element={<MessagesPage />} />
                <Route path="/otherprofile" element={<OtherProfilePage />} />
                <Route path="/editporfile" element={<EditProfilePage/>}/>
                <Route path="/donate" element={<DonatePage/>} />
                <Route path="/myprofile" element={<MyProfilePage/>} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/categories" element={<CategoriesPage />} />
                <Route path="/products" element={<ProductsPage />} />
                <Route path="/orders" element={<OrdersPage />} />
                <Route path="/customers" element={<CustomersPage />} />
                <Route path="/admins" element={<AdminsPage />} />
                <Route path="/success-payment" element={<SuccessPaymentPage/>} />
                <Route path="*" element={<NotFoundPage />} />
            </Route>
        </Routes>
    )
}

export default Navigation;