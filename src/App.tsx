import { BrowserRouter, Routes, Route } from 'react-router-dom';
import BattlePage from './components/map/BattlePage';
import AdminPage from './components/admin/AdminPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<BattlePage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </BrowserRouter>
  );
}
