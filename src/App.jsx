import { useEffect, useState } from 'react';
import { supabase } from './supabase';
import Login from './Login';
import Register from './Register';
import Dashboard from './Dashboard';

function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (!session) {
    return (
      <>
        <Register />
        <hr />
        <Login />
      </>
    );
  }

  return <Dashboard />;
}

export default App;
