import { supabase } from './supabase';

export const loginUser = async (email, password) => {
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    alert(error.message);
  } else {
    alert('Login successful');
  }
};

