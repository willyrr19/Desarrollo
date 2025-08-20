import React from 'react';
import Layout from './Layout';
import Home from './pages/home';
import Calculadora from './pages/Calculadora';
import StudentList from './pages/StudentList';
import FormularioRegistro from './pages/FormularioRegistro';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="home" element={<Home />} />
          <Route path="FormularioRegistro" element={<FormularioRegistro />} />
          <Route path="StudentList" element={<StudentList />} />
          <Route path="Calculadora" element={<Calculadora />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;