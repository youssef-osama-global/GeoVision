import { useEffect, useState } from 'react'
import './App.css'
import TwoD from './components/2D_triangulation/2D'
import Mapping from './components/3D_mapping/3D_mapping'


function App() {

  const [mapping, setMappingState] = useState(true)

  return (
    <> 
      {mapping ? <Mapping /> : <TwoD />}
      
    </>
  )
}

export default App;
