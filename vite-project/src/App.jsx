import { useState, useEffect } from 'react';
import Child from './component/Child';

function App() {

 
  const name = "Rahul";
  const age = 20;

  
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  return (
    <div style={{ padding: '20px' }}>

      
      <h1>Props (Parent to Child)</h1>
      <p>Parent has: name = "{name}", age = {age}</p>
      <Child name={name} age={age} />

      <hr style={{ margin: '30px 0' }} />

      
      <h1>Fetch Users from API</h1>
      {users.map(user => (
        <div key={user.id} style={{ borderBottom: '1px solid #ccc', padding: '8px 0' }}>
          <p>Username: {user.username}</p>
          <p>Email: {user.email}</p>
        </div>
      ))}

    </div>
  );
}

export default App;