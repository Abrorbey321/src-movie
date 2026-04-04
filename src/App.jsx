import { Routes, Route } from 'react-router-dom';
import Index from './pages/Index.jsx';
import MovieDetail from './pages/MovieDetail';

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Index />} />
      {/* Kinoning id si bo'yicha dinamik yo'l */}
      <Route path="/movie/:id" element={<MovieDetail />} />
    </Routes>
  );
};

export default App;