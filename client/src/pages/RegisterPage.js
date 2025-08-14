// import React, { useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// const RegisterPage = () => {
//   const [form, setForm] = useState({
//     name: '', email: '', username: '',
//     password: '', confirmPassword: '',
//     gender: '', dob: '', country: ''
//   });

//   const [errors, setErrors] = useState({});
//   const navigate = useNavigate();

//   const validate = () => {
//     const errs = {};
//     if (!form.name) errs.name = 'Name is required';
//     if (!form.email) errs.email = 'Email is required';
//     if (!form.username) errs.username = 'Username is required';
//     if (!form.password) errs.password = 'Password is required';
//     if (form.password.length < 6) errs.password = 'Minimum 6 characters';
//     if (form.password !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match';
//     if (!form.gender) errs.gender = 'Select gender';
//     if (!form.dob) errs.dob = 'Date of birth required';
//     if (!form.country) errs.country = 'Country required';
//     return errs;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const errs = validate();
//     if (Object.keys(errs).length > 0) return setErrors(errs);
//     try {
//       await axios.post('http://localhost:5000/api/register', form);
//       alert('Registration successful!');
//       navigate('/login');
//     } catch (err) {
//       alert('Registration failed');
//     }
//   };

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//     setErrors({ ...errors, [e.target.name]: '' });
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <h2>Register</h2>

//       <label>Name</label>
//       <input name="name" value={form.name} onChange={handleChange} />
//       {errors.name && <div className="error">{errors.name}</div>}

//       <label>Email</label>
//       <input name="email" value={form.email} onChange={handleChange} />
//       {errors.email && <div className="error">{errors.email}</div>}

//       <label>Username</label>
//       <input name="username" value={form.username} onChange={handleChange} />
//       {errors.username && <div className="error">{errors.username}</div>}

//       <label>Password</label>
//       <input type="password" name="password" value={form.password} onChange={handleChange} />
//       {errors.password && <div className="error">{errors.password}</div>}

//       <label>Confirm Password</label>
//       <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} />
//       {errors.confirmPassword && <div className="error">{errors.confirmPassword}</div>}

//       <label>Gender</label>
//       <select name="gender" value={form.gender} onChange={handleChange}>
//         <option value="">Select</option>
//         <option>Male</option>
//         <option>Female</option>
//         <option>Other</option>
//       </select>
//       {errors.gender && <div className="error">{errors.gender}</div>}

//       <label>Date of Birth</label>
//       <input type="date" name="dob" value={form.dob} onChange={handleChange} />
//       {errors.dob && <div className="error">{errors.dob}</div>}

//       <label>Country</label>
//       <input name="country" value={form.country} onChange={handleChange} />
//       {errors.country && <div className="error">{errors.country}</div>}

//       <button type="submit">Register</button>
//     </form>
//   );
// };

// export default RegisterPage;





import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const RegisterPage = () => {
  const [form, setForm] = useState({
    name: '', email: '', username: '',
    password: '', confirmPassword: '',
    gender: '', dob: '', country: ''
  });

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    const errs = {};
    if (!form.name) errs.name = 'Name is required';
    if (!form.email) errs.email = 'Email is required';
    if (!form.username) errs.username = 'Username is required';
    if (!form.password) errs.password = 'Password is required';
    if (form.password.length < 6) errs.password = 'Minimum 6 characters';
    if (form.password !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match';
    if (!form.gender) errs.gender = 'Select gender';
    if (!form.dob) errs.dob = 'Date of birth required';
    if (!form.country) errs.country = 'Country required';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) return setErrors(errs);
    try {
      await axios.post('http://localhost:5000/api/register', form);
      alert('Registration successful!');
      navigate('/login');
    } catch (err) {
      alert('Registration failed');
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  return (
    <div style={styles.container}>
      <form style={styles.form} onSubmit={handleSubmit}>
        <h2 style={styles.title}>Create Account</h2>

        <input
          style={styles.input}
          placeholder="Your Name"
          name="name"
          value={form.name}
          onChange={handleChange}
        />
        {errors.name && <div style={styles.error}>{errors.name}</div>}

        <input
          style={styles.input}
          placeholder="Your Email"
          name="email"
          value={form.email}
          onChange={handleChange}
        />
        {errors.email && <div style={styles.error}>{errors.email}</div>}

        <input
          style={styles.input}
          placeholder="Username"
          name="username"
          value={form.username}
          onChange={handleChange}
        />
        {errors.username && <div style={styles.error}>{errors.username}</div>}

        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          name="password"
          value={form.password}
          onChange={handleChange}
        />
        {errors.password && <div style={styles.error}>{errors.password}</div>}

        <input
          style={styles.input}
          type="password"
          placeholder="Repeat your password"
          name="confirmPassword"
          value={form.confirmPassword}
          onChange={handleChange}
        />
        {errors.confirmPassword && <div style={styles.error}>{errors.confirmPassword}</div>}

        <select
          style={styles.input}
          name="gender"
          value={form.gender}
          onChange={handleChange}
        >
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>
        {errors.gender && <div style={styles.error}>{errors.gender}</div>}

        <input
          style={styles.input}
          type="date"
          name="dob"
          value={form.dob}
          onChange={handleChange}
        />
        {errors.dob && <div style={styles.error}>{errors.dob}</div>}

        <input
          style={styles.input}
          placeholder="Country"
          name="country"
          value={form.country}
          onChange={handleChange}
        />
        {errors.country && <div style={styles.error}>{errors.country}</div>}

        <button type="submit" style={styles.button}>Sign Up</button>

        <p style={styles.loginText}>
          Already have an account? <a href="/login">Login here</a>
        </p>
      </form>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(to right, #f7c59f, #ef946c)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px'
  },
  form: {
    backgroundColor: '#fff',
    padding: '60px',
    borderRadius: '16px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.25)',
    width: '100%',
    maxWidth: '600px',
    display: 'flex',
    flexDirection: 'column',
    gap: '18px'
  },
  title: {
    textAlign: 'center',
    marginBottom: '10px',
    color: '#333'
  },
  input: {
    padding: '10px 14px',
    borderRadius: '6px',
    border: '1px solid #ccc',
    fontSize: '14px'
  },
  button: {
    padding: '12px',
    background: 'linear-gradient(to right, #f44336, #f44336)',
    color: '#fff',
    fontWeight: 'bold',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    marginTop: '10px'
  },
  error: {
    color: 'red',
    fontSize: '12px',
    marginTop: '-8px',
    marginBottom: '4px'
  },
  loginText: {
    textAlign: 'center',
    marginTop: '10px',
    fontSize: '14px'
  }
  
};

export default RegisterPage;