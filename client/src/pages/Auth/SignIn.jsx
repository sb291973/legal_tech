import { useState } from "react";
import { supabase } from "../../lib/supabase";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

function SignIn() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const handleSignIn = async (e) => {

    e.preventDefault();

    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    setLoading(false);

    if (error) {
      alert("Invalid login credentials");
      return;
    }

    navigate("/dashboard");

  };

  return (

    <div className="auth-page">

      <div className="auth-card">

        <h2>Welcome Back</h2>

        <form onSubmit={handleSignIn}>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            required
          />

          <button type="submit">
            {loading ? "Signing in..." : "Sign In"}
          </button>

        </form>

        <p>
          Don’t have an account?
          <span onClick={()=>navigate("/signup")}>
            Sign Up
          </span>
        </p>

      </div>

    </div>

  );
}

export default SignIn;