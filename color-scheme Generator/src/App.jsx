import { useState,useEffect } from 'react'


import './App.css'

function App() {
  
const[getColor,setGetColor]=useState(false)
const [colorPicked,setColorPicked]=useState("#ffffff")
const [mode,setMode]=useState("")
const [colorsReturned,setColorsReturned]=useState([])
  
useEffect(()=>{(colorsReturned.length>0||getColor)&&
fetch(`https://www.thecolorapi.com/scheme?hex=${colorPicked.replace("#","")}&mode=${mode}`)
.then(res=>res.json())
.then(data=>data?setColorsReturned(data.colors):null)
},[getColor])


colorsReturned.length>0&&colorsReturned.map(color=><div key={color.hex.value}style={{backgroundColor:color.hex.value}}></div>)
// console.log(colorsReturned[0].hex)

  return (
    <>
    <div className = "header">
      <input type="color" value = {colorPicked} onChange={(e)=>{
        setColorPicked(e.target.value)
        console.log(colorPicked)
        }}/>
       

      {/* <label htmlFor="select-mode">Choose Mode</label> */}
      <select name="mode" id="select-mode" value={mode} onChange={(e)=>{
        setMode(e.target.value)
        }}>
        <option value="monochrome">Monochrome</option>
        <option value="monochrome-dark">Monochrome-dark</option>
        <option value="monochrome-light">Monochrome-light</option>
        <option value="analogic">Analogic</option>
        <option value="complement">Complement</option>
        <option value="analogic-complement">Analogic-Complement</option>
        <option value="triad">Triad</option>
        <option value="quad">Quad</option>
      </select>
      
      <button onClick={()=>{setGetColor(prevGetColor=>!prevGetColor)}}>Get color scheme</button>

    </div>
      
      

        <div className = "color-box-set">
          {colorsReturned.length>0&& <>
       <div className = "color-box" style={{backgroundColor:`${colorsReturned[0].hex.value}`}}>{colorsReturned[0].hex.value}</div>
       <div className = "color-box" style={{backgroundColor:`${colorsReturned[1].hex.value}`}}>{colorsReturned[1].hex.value}</div>
       <div className = "color-box" style={{backgroundColor:`${colorsReturned[2].hex.value}`}}>{colorsReturned[2].hex.value}</div>
       <div className = "color-box" style={{backgroundColor:`${colorsReturned[3].hex.value}`}}>{colorsReturned[3].hex.value}</div>
       <div className = "color-box" style={{backgroundColor:`${colorsReturned[4].hex.value}`}}>{colorsReturned[4].hex.value}</div>
       </>}
        </div>
       

    </>
  )
}

export default App
