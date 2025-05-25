import React, { use, useState} from 'react';
import { AuthContext } from '../../Contexts/AuthContext';
import { useNavigate } from 'react-router';

const Login = () => {
  const {loginUser} = use(AuthContext);
  //  const navigate = useNavigate();
     const navigate = useNavigate();

  const [form, setForm] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;
    //  console.log(email, password);

     // firebase sign in send

     loginUser(email, password)
     .then(result => {
      // console.log(result.user)
          const loginInfo = {
            email, 
            lastSignIntime: result.user?.metadata?.lastSignInTime
          }

          // update last sign in db
                  fetch('https://server-side-xi-six.vercel.app/users',{
            method: 'PATCH',
            headers: {
              'content-type': 'application/json'
            },
            body: JSON.stringify(loginInfo)
          })

          .then(res => res.json())
              .then(data =>{
                  console.log(data);
                    navigate('/')
              })
     })
     .catch((error) => {
          console.log(error)
            
      });
 
  };

  const handleGoogleLogin = () => {
    console.log('Google Login Clicked');
    // Add Google login logic here
  };



  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleLogin} className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full p-2 mb-4 border rounded input-accent"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full p-2 mb-4 border rounded"
          required
        />

        <button
          type="submit"
          className="w-full btn btn-success text-white p-2 rounded hover:bg-white hover:text-black"
        >
          Login
        </button>

        <p className="text-center mt-4">
          Don’t have an account?{' '}
          <a href="/register" className="text-blue-600 hover:underline">
            Register here
          </a>
        </p>

        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={handleGoogleLogin}
            className="w-full bg-red-500 text-white p-2 rounded hover:bg-red-600"
          >
            Continue with Google
          </button>
        </div>
      </form>
    </div>
  );
};

export default Login;
