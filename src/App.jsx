

import './App.css'
import Watch from '../components/Watch/Watch';

function App() {

  const watches=[
    {id:1, name:'Apple watch',price:200},
    {id:2, name:'Samsung watch',price:200},
    {id:3, name:'MI Apple watch',price:200},

  ]
  

  return (
    <>
    <h1>VIte + React</h1>
    {
      watches.map(watch => <Watch key={watch.id} watch={watch}></Watch>)
    }
    
 
    </>
  )
}

export default App
