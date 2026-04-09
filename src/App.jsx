import './App.css'
import { Route, Routes } from 'react-router-dom'
import ProtectedManagementRoute from './components/ProtectedManagementRoute'
import HomePage from './pages/HomePage'
import CategoryNewsPage from './pages/CategoryNewsPage'
import LoginPage from './pages/LoginPage'
import ManagementDetailPage from './pages/ManagementDetailPage'
import NewsDetailPage from './pages/NewsDetailPage'
import UnauthorizedPage from './pages/UnauthorizedPage'

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/unauthorized" element={<UnauthorizedPage />} />
      <Route path="/" element={<HomePage />} />
      <Route path="/categories/:categoryId" element={<CategoryNewsPage />} />
      <Route path="/news/:newsId" element={<NewsDetailPage />} />
      <Route element={<ProtectedManagementRoute />}>
        <Route
          path="/management/:managementPath"
          element={<ManagementDetailPage />}
        />
      </Route>
    </Routes>
  )
}

export default App
