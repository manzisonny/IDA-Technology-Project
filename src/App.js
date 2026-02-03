import logo from './logo.svg';
import './App.css';
import { BrowserRouter as router, Route, Routes, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Counter from './components/Counter';
import Students from './components/student/student1';
import OnSubmit1 from './components/OnSubmit1';


function App() {
  return (
    <>

    <h2 className="text-primary">THIS IS HOME</h2>
    
    <Navbar/>
    <Routes>
<Route path="/OnSubmit1" element={<OnSubmit1/>}/>
<Route path="/Counter" element={<Counter/>}/>

    </Routes>
    </>
    
  );
}

export default App;
  