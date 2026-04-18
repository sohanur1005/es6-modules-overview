

import { useEffect, useState } from 'react';
import './App.css'
import Watch from './components/Watch/Watch';

function App() {

  const [watches,setWatches]=useState([]);
  useEffect( ()=>{
    fetch('/watches.json')
    .then(res=> res.json())
    .then(data =>setWatches(data))
  },[])

  /*const watches = [
  {
    id: 1,
    name: "Apple Watch Series 9",
    brand: "Apple",
    price: 399,
    color: "Midnight Black",
    display: "OLED",
    batteryLife: "18 hours"
  },
  {
    id: 2,
    name: "Samsung Galaxy Watch 6",
    brand: "Samsung",
    price: 299,
    color: "Silver",
    display: "AMOLED",
    batteryLife: "40 hours"
  },
  {
    id: 3,
    name: "Xiaomi Mi Watch",
    brand: "Xiaomi",
    price: 150,
    color: "Navy Blue",
    display: "LCD",
    batteryLife: "16 days"
  },
  {
    id: 4,
    name: "Huawei Watch GT 4",
    brand: "Huawei",
    price: 250,
    color: "Brown",
    display: "AMOLED",
    batteryLife: "14 days"
  },
  {
    id: 5,
    name: "Amazfit GTR 4",
    brand: "Amazfit",
    price: 180,
    color: "Gray",
    display: "AMOLED",
    batteryLife: "12 days"
  }
]; */
  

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
