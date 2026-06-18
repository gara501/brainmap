import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ArchetypesApp from './ArchetypesApp.jsx'
import { ArchetypeTestPage, ArchetypesPage } from './ArchetypesApp.jsx'
import CognitiveDynamicsPage from './CognitiveDynamicsPage.jsx'
import IndividuationTestPage from './IndividuationTestPage.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ArchetypesApp />} />
        <Route path="/arquetipos" element={<ArchetypesPage />} />
        <Route path="/test-arquetipos" element={<ArchetypeTestPage />} />
        <Route path="/test-dinamica-cognitiva" element={<CognitiveDynamicsPage />} />
        <Route path="/test-individuacion" element={<IndividuationTestPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
