import { supabase } from './supabase';

export const registerUser = async (
  email,
  password,
  username,
  role
) => {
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
