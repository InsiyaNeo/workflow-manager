import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import ListWorkflows from './pages/ListWorkflows';
import CreateWorkflow from './pages/CreateWorkflow';
import EditWorkflow from './pages/EditWorkflow';
import './App.css';

function Navigation() {
  const location = useLocation();
  
  return (
    <nav className="nav">
      <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
        Workflows
      </Link>
      <Link to="/create" className={location.pathname === '/create' ? 'active' : ''}>
        Create New
      </Link>
    </nav>
  );
}

function App() {
  return (
    <Router>
      <div className="header">
        <div className="container">
          <h1>Workflow Manager</h1>
          <Navigation />
        </div>
      </div>
      
      <div className="container">
        <Routes>
          <Route path="/" element={<ListWorkflows />} />
          <Route path="/create" element={<CreateWorkflow />} />
          <Route path="/edit/:name" element={<EditWorkflow />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
