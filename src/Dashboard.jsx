import { useEffect, useState } from 'react';
import { supabase } from './supabase';
import FarmerAddProduct from './FarmerAddProduct';
import ManufacturerDashboard from './ManufacturerDashboard';




export default function Dashboard() {
  const [role, setRole] = useState('');

  useEffect(() => {
    const fetchRole = async () => {
      const user = (await supabase.auth.getUser()).data.user;

      const { data } = await supabase
        .from('users')
        .select('role')
        .eq('id', user.id)
        .single();

      setRole(data.role);
    };

    fetchRole();
  }, []);

  return (
    <div>
      <h2>{role} Dashboard</h2>
      <button onClick={() => supabase.auth.signOut()}>Logout</button>
      
      {role === 'Farmer' && <FarmerAddProduct />}

      {role === 'Manufacturer' && <ManufacturerDashboard />}
    </div>
    
  );
}
