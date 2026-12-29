import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import ReportItem from './pages/ReportItem';
import BrowseItems from './pages/BrowseItems';
import ItemDetails from './pages/ItemDetails';

const STUDENT_NAME = 'Manas Rawat';
const ROLL_NUMBER = '2603201000015';

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/report" element={<ReportItem />} />
            <Route path="/browse" element={<BrowseItems />} />
            <Route path="/items/:id" element={<ItemDetails />} />
          </Routes>
        </main>
        <footer>
          Campus Lost and Found Portal | {STUDENT_NAME} | {ROLL_NUMBER}
        </footer>
      </div>
    </BrowserRouter>
  );
}
