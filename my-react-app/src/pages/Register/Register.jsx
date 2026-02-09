const Register = () => {
  return (
    <div className="auth">
      <h2>Register</h2>

      <form>
        <input placeholder="Name" />
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />
        <button>Register</button>
      </form>
    </div>
  );
};

export default Register;
