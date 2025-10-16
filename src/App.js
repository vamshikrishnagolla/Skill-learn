import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home'
import Clubs from './components/Clubs'
import './App.css';

const App = () => (
    <Router>
        <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/clubs' element={<Clubs/>}/>
        </Routes>
    </Router>

)

export default App;
