// import React, { useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// const LoginPage = () => {
//   const [form, setForm] = useState({ username: '', password: '' });
//   const [error, setError] = useState('');
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//     setError('');
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!form.username || !form.password) return setError('All fields required');
//     try {
//       const res = await axios.post('http://localhost:5000/api/login', form);
//       alert('Login successful!');
//       if (form.username === 'sanika') {
//         navigate('/admindashboard');
//       } else {
//         navigate('/traveldashboard');
//       }
//     } catch (err) {
//       setError('Invalid credentials');
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <h2>Login</h2>

//       <label>Username</label>
//       <input name="username" value={form.username} onChange={handleChange} />

//       <label>Password</label>
//       <input type="password" name="password" value={form.password} onChange={handleChange} />

//       {error && <div className="error">{error}</div>}

//       <button type="submit">Login</button>
//     </form>
//   );
// };

// export default LoginPage;

// import React, { useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// const LoginPage = () => {
//   const [form, setForm] = useState({ username: '', password: '' });
//   const [error, setError] = useState('');
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//     setError('');
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!form.username || !form.password) {
//       setError('All fields are required');
//       return;
//     }

//     try {
//       const res = await axios.post('http://localhost:5000/api/login', form);
//       alert('Login successful!');

//       // ✅ Case-insensitive check
//       if (res.data.user.username.toLowerCase() === 'sanika') {
//         navigate('/AdminDashboard');
//       } else {
//         navigate('/TravelDashboard');
//       }
//     } catch (err) {
//       console.error(err);
//       setError('Invalid username or password');
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} className="login-form">
//       <h2>Login</h2>

//       <label>Username</label>
//       <input
//         name="username"
//         value={form.username}
//         onChange={handleChange}
//         placeholder="Enter username"
//       />

//       <label>Password</label>
//       <input
//         type="password"
//         name="password"
//         value={form.password}
//         onChange={handleChange}
//         placeholder="Enter password"
//       />

//       {error && <div className="error" style={{ color: 'red' }}>{error}</div>}

//       <button type="submit">Login</button>
//     </form>
//   );
// };

// export default LoginPage;



import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.username || !form.password) {
      setError('All fields are required');
      return;
    }

    try {
      const res = await axios.post('http://localhost:5000/api/login', form);
      alert('Login successful!');

      if (res.data.user.username.toLowerCase() === 'sanika') {
        navigate('/AdminDashboard');
      } else {
        navigate('/TravelDashboard');
      }
    } catch (err) {
      console.error(err);
      setError('Invalid username or password');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.avatarContainer}>
          <img
            src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
            alt="User Icon"
            style={styles.avatar}
          />
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <label style={styles.label}>Username</label>
          <input
            name="username"
            value={form.username}
            onChange={handleChange}
            placeholder="Enter username"
            style={styles.input}
          />

          <label style={styles.label}>Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Enter password"
            style={styles.input}
          />

          {error && <div className="error" style={{ color: 'red', fontSize: '13px', marginTop: '5px' }}>{error}</div>}

          <button type="submit" style={styles.button}>LOGIN</button>

          <div style={styles.bottomText}>
            <label style={styles.remember}>
              <input type="checkbox" style={{ marginRight: '5px' }} />
              Remember me
            </label>
            <a href="#" style={styles.forgot}>Forgot Password?</a>
          </div>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '60vh',
    background: 'linear-gradient(to bottom, #f7c59f, #ef946c)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    backgroundColor: '#ffffffff',
    borderRadius: '20px',
    padding: '40px',
    width: '480px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  avatarContainer: {
    marginBottom: '20px',
  },
  avatar: {
    width: '150px',
    height: '150px',
    borderRadius: '50%',
    objectFit: 'cover',
    boxShadow: '0 0 8px rgba(0,0,0,0.15)',
  },
  form: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    marginBottom: '5px',
    fontWeight: '500',
    fontSize: '14px',
    color: '#333',
  },
  input: {
    padding: '12px',
    marginBottom: '15px',
    borderRadius: '8px',
    border: '1px solid #ccccccff',
    fontSize: '14px',
  },
  button: {
    padding: '12px',
    backgroundColor: '#f44336',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontWeight: 'bold',
    fontSize: '15px',
    cursor: 'pointer',
    marginTop: '10px',
  },
  bottomText: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '12px',
    marginTop: '15px',
    color: '#555',
  },
  remember: {
    display: 'flex',
    alignItems: 'center',
  },
  forgot: {
    color: '#003366',
    textDecoration: 'none',
  },
  icon: {
  width: '120px',
  height: '120px',
  borderRadius: '50%',
  objectFit: 'cover',
  border: '4px solid #f0f0f0', // optional border for better look
  boxShadow: '0 0 10px rgba(244, 244, 242, 0.15)', // optional subtle shadow
},
};

export default LoginPage;

