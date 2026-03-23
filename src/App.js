import './App.css';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { lazy, Suspense } from 'react';
// import Audi from './components/Audi';
// import BMW from './components/BMW';
// import Audi from './components/Audi';
// import Jaguar from './components/Jaguar';
// import Lexus from './components/Lexus';
// import Welcome from './components/Welcome';
// import Page1 from './components/Page1'n;
// import Page2 from './components/Page2';


const BMW = lazy(() => import("./components/BMW"))
const Audi = lazy(() => import('./components/Audi'))
const Jaguar = lazy(() => import("./components/Jaguar"))
const Lexus = lazy(() => import("./components/Lexus"))
const Page1 = lazy(() => import("./components/Page1"))
const Page2 = lazy(() => import("./components/Page2"))
const Welcome = lazy(() => import("./components/Welcome"))


function App() {
  return (
    <BrowserRouter>
    <div className="App">
    <Routes>
      <Route path='/bmw' element={<BMW />} />
      <Route path='/audi' element={<Audi />} />
      <Route path='/jaguar' element={<Jaguar />}/>
      <Route path='/lexus' element={<Lexus/>} />//
      <Route path='/welcome' element={<Welcome />} />
      <Route path='/welcome/page1' element={<Page1 />} />
      <Route path='/welcome/page2' element={<Page2 />} />
      </Routes>

      <ul style={{display: 'flex', justifyContent: 'space-around', listStyle: 'none'}}>
        <li style={{border:'3px solid black', backgroundColor: 'blue'}}><Link to='/bmw'>page BMW</Link></li>
        <li style={{border:'3px solid black', backgroundColor: 'red'}}><Link to='/audi'>page Audi</Link></li>
        <li style={{border:'3px solid black', backgroundColor: 'yellow'}}><Link to='/jaguar'>page Jaguar</Link></li>
        <li style={{border:'3px solid black', backgroundColor: 'green', color: 'black'}}><Link to='/lexus'>page Lexus</Link></li>
        <li style={{border:'3px solid black', backgroundColor: 'purple', color: 'white'}}><Link to='/welcome'>page Welcome</Link></li>
      </ul>
    </div>
    </BrowserRouter>

  );
}


export default App;
