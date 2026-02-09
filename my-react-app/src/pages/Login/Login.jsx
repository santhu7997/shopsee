const Login = () => {
  return (
    <div className="auth">
      <h2>Login</h2>

      <form>
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />
        <button>Login</button>
      </form>
    </div>
  );
};

export default Login;
