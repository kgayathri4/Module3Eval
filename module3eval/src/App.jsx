import { BrowserRouter, Routes,Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Login from "./pages/Login";
import ProtectedRoute from "./routes/ProtectedRoute";
import AdminDashboard from "./pages/AdminDashboard";
import CustomerDashboard from "./pages/CustomerDashboard";
import UpdateRestaurant from "./pages/UpdateRestaurant";

function App(){
    return(
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Login />} />
                    <Route path="/admin/dashboard" element={
                        <ProtectedRoute role="admin">
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                    />
                    <Route path="/admin/restuarants/update/:id" element={
                        <ProtectedRoute role="admin">
                            <UpdateRestaurant />
                        </ProtectedRoute>
                    }
                    />
                    <Route path="/admin/restuarants/update/:id" element={
                        <ProtectedRoute role="admin">
                            <UpdateRestaurant />
                        </ProtectedRoute>
                    }
                    />
                    <Route path="/customers/dashboard" element={
                        <ProtectedRoute role="customer">
                            <CustomerDashboard />
                        </ProtectedRoute>
                    }
                    />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;