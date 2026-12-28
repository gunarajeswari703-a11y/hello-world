
import './App.css';

import {
  HashRouter,
  Routes,
  Route,
  Link
} from 'react-router-dom';

import CompA from './ComponentA.jsx';
import CompB from './ComponentB.jsx';
import CompC from './ComponentC.jsx';

function Home() {
  return <h2>Welcome Home</h2>;
}

function Navigation() {
  return (
    <nav>
      <Link to="/">Home</Link>
      {' | '}
      <Link to="/a">Component A</Link>
      {' | '}
      <Link to="/b">Component B</Link>
      {' | '}
      <Link to="/c">Component C</Link>
    </nav>
  );
}

function App() {
  return (
    <HashRouter>
      <div className="App">
        <h1>Hello from APP</h1>

        <Navigation />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/a" element={<CompA />} />
          <Route path="/b" element={<CompB />} />
          <Route path="/c" element={<CompC />} />
        </Routes>
      </div>
    </HashRouter>
  );
}

export default App;
