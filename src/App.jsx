import { useCallback, useEffect, useRef, useState } from 'react'

import './App.css'


function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const passwordRef = useRef(null)

  const copyPasswordToClipboard = useCallback(()=>{
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
  },[password]);

  const passwordGenerator = useCallback(()=>{
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPabcdefghijklmnopqrst"

    if(numberAllowed) str = str + "123456789"
    if(charAllowed) str = str + "!@#$%^&*()_+"

    for(let i=1; i<=length; i++){
      let char = Math.floor(Math.random() * str.length)
      pass = pass + str.charAt(char)
    }

    setPassword(pass)

  },[length,numberAllowed,charAllowed]);

  

  useEffect(()=>{
    passwordGenerator()
  },[length,charAllowed,numberAllowed,passwordGenerator])

  return (
    <>
      <div>

        <div>
          <h1>Password generator</h1>
        </div>
        <div>
         <input
          type="text" 
          value={password} 
          readOnly
          ref={passwordRef}
        />
        <button 
        onClick={copyPasswordToClipboard}
        >Copy</button>
        <br />
        <br />

        <div>
          <input
        type="range" 
        min={8}
        max={15}
        value={length}
        onChange={(e)=>{setLength(e.target.value)}}
        /> 
        <label>length: {length}</label>
        
        </div>
        <div>
          <input 
          type="checkbox"
          defaultChecked={numberAllowed}
          id="numberInput"
          onChange={()=>setNumberAllowed(prev => !prev)}
          />
          <label htmlFor='numberInput' >Numbers</label>
        </div>

        <div>
          <input 
          type="checkbox"
          defaultChecked={charAllowed}
          id='characterInput'
          onChange={(e)=> setCharAllowed(prev => !prev)}
          />
          <label htmlFor="characterInput">character</label>
        </div>

        </div>
      </div>
    
    </>
  )
    
  
}

export default App
