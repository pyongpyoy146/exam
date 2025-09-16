import React from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Homepage from './components/Homepage';
import About from './components/About';
import Contacts from './components/Contacts';

function App() {
    return (
        <Router>
            <nav>
                <Link to="/">Homepage</Link>
                <Link to="/about">About</Link>
                <Link to="/contacts">Contacts</Link>
            </nav>
            <Routes>
                <Route path="/" element={<Homepage />} />
                <Route path="/about" element={<About />} />
                <Route path="/contacts" element={<Contacts />} />
            </Routes>
        </Router>
    );
}

ReactDOM.render(<App />, document.getElementById('app'));

require('./bootstrap');