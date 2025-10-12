import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'
import Home from './components/Home.jsx';
import Admin from './components/Admin.jsx';
import Tree from './components/Tree.jsx';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/:username" element={<Tree/>}/>
      </Routes>
    </Router>
  );
}

export default App;