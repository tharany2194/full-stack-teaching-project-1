import React ,{useState, useEffect} from 'react'
import axios from 'axios';

const UserForm = () => {

    const [name,setName] = useState("");
    const [age,setAge] = useState("")
    const [users, setUsers] = useState([])
   const [editId,setEditId] = useState(null)


const loadUsers = async()=>{
  const response = await axios.get("http://localhost:5000/users");
  console.log(response.data);
  setUsers(response.data);
}

useEffect(()=>{
  loadUsers();
},[])


const editUser = (user) =>{
  setName(user.name);
  setAge(user.age);
  setEditId(user._id);
}

const deleteUser = async(id)=>{
  await axios.delete(`http://localhost:5000/users/${id}`);
  loadUsers();
}
   const handleSubmit= async (e)=>{
      e.preventDefault();
      if (editId){
        await axios.put(`http://localhost:5000/users/${editId}`,{name,age})
        setEditId(null);
      } else {
        await axios.post("http://localhost:5000/users",{name,age})
      }
      setName("");
      setAge("");
      loadUsers();
    }
  return (
    <div>
      <h1>User Form</h1>
      <form onSubmit = {handleSubmit}>
        <input 
        type="text" 
        placeholder='User Name'
        onChange ={(e)=>setName(e.target.value)}
        value ={name}
        />
        <input
        type="text"
        placeholder='User age' 
        onChange={(e)=>{setAge(e.target.value); console.log("typed")}}
        value= {age}/>
         <button>{editId? "Update" : "Add"}</button>
      </form>
     <hr />
     <h3>User Lists</h3>
    {users.map(user => (
        <div key={user._id}>
          <p>{user.name} - {user.age}</p>
          <button onClick={() => editUser(user)}>Edit</button>
          <button onClick={() => deleteUser(user._id)}>Delete</button>
        </div>
      ))}

    </div>
  )
}

export default UserForm
