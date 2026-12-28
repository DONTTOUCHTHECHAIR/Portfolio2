import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Portfolio } from './components/Portfolio';
import { Resume } from './components/Resume';

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/resume" element={<Resume />} />
      </Routes>
    </BrowserRouter>
  );
}