import {  Outlet } from "react-router"
import { useSelector } from "react-redux"
const AdminRoute = () => {

    const {userInfo} = useSelector((state) => state.auth);
  return userInfo && userInfo.isAdmin ? <Outlet /> : <Navigate to="/Login" replace />
}

export default AdminRoute
