import "./App.css";
import Footer from "./components/Footer";
import HomeLayout from "./layouts/HomeLayout";
import DefaultLayout from "./layouts/DefaultLayout";
import AdminLayout from "./layouts/AdminLayout.jsx";
import { Router, Routes, Route } from "react-router-dom";
import { routes } from "./routes.js";
import { adminRoutes } from "./adminRoutes.js";
import AdminMain from "./pages/admin/AdminMain.jsx";

function App() {
  return (
    <Routes>
      {/* Main */}
      <Route
        path="/"
        element={
          <>
            <HomeLayout />
            <Footer />
          </>
        }
      ></Route>

      {/* Other */}
      {routes.map(({ path, component: Component }) => (
        <Route
          path={path}
          element={
            <>
              <DefaultLayout>
                <Component />
              </DefaultLayout>
            </>
          }
        />
      ))}

      {/* Admin*/}
      <Route path="/admin" element={<AdminLayout />}>
        {/* Admin Main*/}
        <Route index element={<AdminMain />} />

        {/* Admin Other*/}
        {adminRoutes.map(({ path, component: Component }) => (
          <Route path={path} element={<Component />}></Route>
        ))}
      </Route>
    </Routes>
  );
}

export default App;
