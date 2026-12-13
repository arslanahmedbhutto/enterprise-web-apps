import './App.css';
import Homepage from './components/homepage/homepage';
import Login from './components/login/login';
import Register from './components/register/register';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

function App() {
  return (
    <div className="App">
     {/* <Homepage /> */}
     {/* <Login /> */}
     <Register />
    </div>
  );
}

export default App;
