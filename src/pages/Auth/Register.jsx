import React, { useState, use} from 'react';
import { AuthContext } from '../../Contexts/AuthContext';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router';



const Register = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    photoURL: '',
    password: '',
  });

    const validatePassword = (password) => {
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasLength = password.length >= 6;
    return hasUpper && hasLower && hasLength;
  };
    const [passwordValid, setPasswordValid] = useState(false);
     const [errorMessage, setErrorMessage] = useState('');
     console.log(passwordValid)

    const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    if (name === 'password') {
      const isValid = validatePassword(value);
      setPasswordValid(isValid);
      if (!isValid) {
        setErrorMessage('Password must have uppercase, lowercase, and be at least 6 characters.');
      } else {
        setErrorMessage('');
         setPasswordValid(true);
      }
    }


  };



 const {createUser, updateUserProfile} = use(AuthContext);
 const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);
    
    const {email, password, ...restFormData} = Object.fromEntries(formData.entries())
    
    // console.log('Form submitted:');

      createUser(email, password)
        .then(result =>{
          // console.log(result.user);
         updateUserProfile(form.name.value, form.photoURL.value);
        //  console.log(form.name);
          const userProfile = {
                email,
                ...restFormData,

               creationTime: result.user?.metadata?.creationTime,
               lastSignInTime:result.user?.metadata?.lastSignInTime,
          }
          // console.log(userProfile);
          
          //save user in the db
          fetch('https://server-side-xi-six.vercel.app/users',{
            method: 'POST',
            headers: {
              'content-type': 'application/json'
            },
            body: JSON.stringify(userProfile)
          })
            .then(res => res.json())
            .then(data =>{
              if(data.insertedId){
                // console.log("added");
                Swal.fire({
                    position: "center",
                    icon: "success",
                    title: "Your work has been saved",
                    showConfirmButton: false,
                    timer: 2000
                  });

                  // form.reset();

                  navigate('/')
              }
              
            })
        })
          .catch((error) => {
          console.log(error)
            
      });

    
  };

  const handleGoogleLogin = () => {
    console.log('Google Login Clicked');
  };

   
 

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleRegister} className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>

      {errorMessage && (
        <div className="bg-red-100 text-red-700 p-2 mb-4 rounded">
          {errorMessage}
        </div>
      )}

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          className="w-full p-2 mb-4 border rounded"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full p-2 mb-4 border rounded"
          required
        />

        <input
          type="text"
          name="photoURL"
          placeholder="Photo URL"
          value={form.photoURL}
          onChange={handleChange}
          className="w-full p-2 mb-4 border rounded"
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
          Register
        </button>

        <p className="text-center mt-4">
          Already have an account?{' '}
          <a href="/login" className="text-blue-600 hover:underline">
            Login here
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

export default Register;
