import './Register.css';

export default function Register() {
  return (
    <div className='register'>
      <h2>Register</h2>
      <input placeholder='Name' />
      <input placeholder='Email' />
      <input placeholder='Password' type='password' />
      <button>Register</button>
    </div>
  );
}
