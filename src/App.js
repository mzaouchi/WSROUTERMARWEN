import { useState } from 'react';
import './App.css';
import ListUsers from './Components/ListUsers';
import NavUser from './Components/NavUser';
import { Route, Routes } from 'react-router-dom';
import Home from './Components/Home';
import Contact from './Components/Contact';
import Profil from './Components/Profil';

function App() {

  const [users,setUsers] = useState([
    {name : "Marwen", age : 20, id : Math.random()},
    {name : "Sadok", age : 2, id : Math.random()},
    {name : "Dhia", age : 200, id : Math.random()},
    {name : "Jihen", age : 1000, id : Math.random()},

  ])
  return (
    <div>
    

      <NavUser/>

      <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/jihen' element={<ListUsers users={users}/>}/>
          <Route path='/marwen' element={<Contact/>}/>
          <Route path='/Profil/:id' element={<Profil users={users}/>}/>
      </Routes>

    </div>
  );
}

export default App;
