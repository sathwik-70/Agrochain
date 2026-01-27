import { useState } from 'react';
import { supabase } from './supabase';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [role, setRole] = useState('Farmer');

  const register = async () => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password
    });

    if (error) {
      alert(error.message);
      return;
    }

    const { error: profileError } = await supabase
      .from('users')
      .insert({
        id: data.user.id,
        username,
        role
      });

    if (profileError) {
      alert(profileError.message);
    } else {
      alert('Registration successful');
    }
  };

  return (
    <div>
      <h2>Register</h2>

      <input placeholder="Username" onChange={e => setUsername(e.target.value)} />
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />

      <select onChange={e => setRole(e.target.value)}>
        <option>Farmer</option>
        <option>Manufacturer</option>
        <option>Distributor</option>
        <option>Retailer</option>
        <option>Customer</option>
      </select>

      <button onClick={register}>Register</button>
    </div>
  );
}
