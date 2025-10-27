import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [Foods,SetFoods]=useState(["Briyani","fishFry","Chickengravy"])
  const [Newfood,SetNewfood]=useState("");
  const addFood=()=>{
    if(Newfood.trim()!==""){
      SetFoods([...Foods,Newfood]);
      SetNewfood("");
    }
  }
  const deletefood=(indextoDelete)=>{
    const updatelist=Foods.filter((food,i)=>i!==indextoDelete);
    SetFoods(updatelist);
  }

  return (
    <>
      <div>
        <h2>Food App</h2>
        <input
        type="text" value={Newfood}
        onChange={(e)=>SetNewfood(e.target.value)}
        placeholder="Add New Food"/>
        <button onClick={addFood}>Add</button>
        <ul>
          {Foods.map((Foods,index)=>{
            <li key={index}>
              {Foods}<button onClick={()=>deletefood(index)}>Delete</button>
            </li>
          })}
        </ul>
      </div>
       
    </>
  )
}

export default App
