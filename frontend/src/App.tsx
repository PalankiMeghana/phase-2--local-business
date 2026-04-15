// // import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import { AuthProvider } from './context/AuthContext';
// import ErrorBoundary from './components/ErrorBoundary';
// import Navbar from './components/Navbar';
// import Footer from './components/Footer';

// // Pages
// import Home from './pages/Home';
// import Login from './pages/Login';
// import Register from './pages/Register';
// import SearchResults from './pages/SearchResults';
// import BusinessDetails from './pages/BusinessDetails';
// import NotFound from './pages/NotFound';
// import Dashboard from './pages/Dashboard'; //

// // Vendor Components
// import AddBusiness from './vendor/AddBusiness'; //
// import Products from './vendor/Products';       //
// import AddProduct from './vendor/AddProduct';   //

// function App() {
//   return (
//     <ErrorBoundary>
//       <BrowserRouter>
//         <AuthProvider>
//           <div className="min-h-screen bg-white flex flex-col">
//             <Navbar />
//             <main className="flex-1">
//               <Routes>
//                 {/* Public Routes */}
//                 <Route path="/" element={<Home />} />
//                 <Route path="/login" element={<Login />} />
//                 <Route path="/register" element={<Register />} />
//                 <Route path="/search" element={<SearchResults />} />
//                 <Route path="/business/:id" element={<BusinessDetails />} />
                
//                 {/* Dashboard (Landing page after login) */}
//                 <Route path="/dashboard" element={<Dashboard />} />

//                 {/* Vendor Routes (Added these) */}
//                 <Route path="/vendor/add-business" element={<AddBusiness />} />
//                 <Route path="/vendor/products" element={<Products />} />
//                 <Route path="/vendor/add-product" element={<AddProduct />} />

//                 {/* 404 */}
//                 <Route path="*" element={<NotFound />} />
//               </Routes>
//             </main>
//             <Footer />
//           </div>
//         </AuthProvider>
//       </BrowserRouter>
//     </ErrorBoundary>
//   );
// }

// export default App;
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ErrorBoundary from './components/ErrorBoundary';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import SearchResults from './pages/SearchResults';
import BusinessDetails from './pages/BusinessDetails';
import NotFound from './pages/NotFound';
import Dashboard from './pages/Dashboard';

// Vendor Components
// (Make sure these files exist in src/vendor/ or adjust the path)
import AddBusiness from './vendor/AddBusiness'; 
import Products from './vendor/Products';       
import AddProduct from './vendor/AddProduct';   

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <div className="min-h-screen bg-white flex flex-col">
            <Navbar />
            <main className="flex-1">
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/search" element={<SearchResults />} />
                <Route path="/business/:id" element={<BusinessDetails />} />
                
                {/* Dashboard (Landing page after login) */}
                <Route path="/dashboard" element={<Dashboard />} />

                {/* Vendor Routes */}
                <Route path="/vendor/add-business" element={<AddBusiness />} />
                <Route path="/vendor/products" element={<Products />} />
                <Route path="/vendor/add-product" element={<AddProduct />} />

                {/* 404 Route */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;