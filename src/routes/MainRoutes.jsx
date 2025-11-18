
import { BrowserRouter, Route, Routes } from 'react-router'
import Dashboard from '../pages/admin/Dashboard'
import AddProject from '../pages/admin/AddProject'
import AddClient from '../pages/admin/AddClient'
import ContactData from '../pages/admin/ContactData'
import Subscribers from '../pages/admin/Subscribers'
import LandingPage from '../pages/LandingPage'

function MainRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />

        <Route path="/admin" element={<Dashboard />} />
        <Route path="/admin/add-project" element={<AddProject />} />
        <Route path="/admin/add-client" element={<AddClient />} />
        <Route path="/admin/contacts" element={<ContactData />} />
        <Route path="/admin/subscribers" element={<Subscribers />} />
      </Routes>
    </BrowserRouter>
  )
}

export default MainRoutes