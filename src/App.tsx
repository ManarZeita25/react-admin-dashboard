// App.tsx
import { Routes, Route } from "react-router-dom";
import Layout from "./components/ui/Layout";
import AppThemeProvider from "./AppThemeProvider";
import Team from "./pages/team/Team";
import Contacts from "./pages/contacts/Contacts";
import Invoices from "./pages/Invoices/Invoices";
import Form from "./pages/form/Form";
import Calendar from "./pages/calendar/Calendar";
import Faq from "./pages/FAQ/Faq";
import TopSalariesChart from "./pages/BarChart/TopSalariesChart";
import RolePieChart from "./pages/pie chart/RolePieChart";
import SalaryTrendChart from "./pages/LineChart/SalaryTrendChart";
import GeoChart from "./pages/GeoChart/GeoChart";
import Dashboard from "./dashboard/Dashboard";
export default function App() {
  return (
    <AppThemeProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="team" element={<Team />} />
          <Route path="contacts" element={<Contacts />} />
          <Route path="invoices" element={<Invoices />} />
          <Route path="profile" element={<Form />} />
          <Route path="calendar" element={<Calendar />} />
          <Route path="faq" element={<Faq />} />
          <Route path="bar" element={<TopSalariesChart />} />
          <Route path="pie" element={<RolePieChart />} />
          <Route path="line" element={<SalaryTrendChart />} />
          <Route path="map" element={<GeoChart />} />
        </Route>
      </Routes>
    </AppThemeProvider>
  );
}
