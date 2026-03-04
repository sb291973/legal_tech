import { useEffect, useState } from "react";
import { apiFetch } from "../lib/api";
import { supabase } from "../lib/supabase";
import { useNavigate } from "react-router-dom";

function Dashboard() {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  const [protectedData, setProtectedData] = useState(null);
  const [repository, setRepository] = useState(null);
  const [negotiator, setNegotiator] = useState(null);
  const [intelligence, setIntelligence] = useState(null);

  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteResult, setInviteResult] = useState("");

  useEffect(() => {
    initialize();
  }, []);

  /*
  ----------------------------------
  INITIALIZE DASHBOARD
  ----------------------------------
  */

  const initialize = async () => {

    const { data } = await supabase.auth.getSession();

    if (!data.session) {
      navigate("/signin");
      return;
    }

    await loadData();

    setLoading(false);
  };

  /*
  ----------------------------------
  LOAD BACKEND DATA
  ----------------------------------
  */

  const loadData = async () => {

    try {

      const context = await apiFetch("/protected");
      setProtectedData(context);

      const repo = await apiFetch("/repository/contracts");
      setRepository(repo);

      const negotiatorData = await safeFetch("/negotiator/clauses");
      setNegotiator(negotiatorData);

      const intelligenceData = await safeFetch("/intelligence/analytics");
      setIntelligence(intelligenceData);

    } catch (err) {

      console.error(err);

      if (err.message.includes("Unauthorized")) {
        navigate("/signin");
      }

    }
  };

  /*
  ----------------------------------
  SAFE FETCH (PLAN GATED MODULES)
  ----------------------------------
  */

  const safeFetch = async (endpoint) => {

    try {

      return await apiFetch(endpoint);

    } catch (err) {

      return { error: err.message };

    }

  };

  /*
  ----------------------------------
  INVITE USER
  ----------------------------------
  */

  const handleInvite = async () => {

    try {

      const result = await apiFetch("/invite-user", {
        method: "POST",
        body: JSON.stringify({ email: inviteEmail })
      });

      setInviteResult(result.message);

    } catch (err) {

      setInviteResult(err.message);

    }
  };

  /*
  ----------------------------------
  LOGOUT
  ----------------------------------
  */

  const handleLogout = async () => {

    await supabase.auth.signOut();

    navigate("/");

  };

  /*
  ----------------------------------
  LOADING STATE
  ----------------------------------
  */

  if (loading) {
    return (
      <div style={{ padding: "120px 40px" }}>
        <h2>Loading Dashboard...</h2>
      </div>
    );
  }

  return (

    <div style={{ padding: "120px 40px" }}>

      <h2>LexFlow Dashboard</h2>

      <button onClick={handleLogout}>
        Logout
      </button>

      <hr />

      <h3>Context</h3>
      <pre>{JSON.stringify(protectedData, null, 2)}</pre>

      <hr />

      <h3>Repository Module</h3>
      <pre>{JSON.stringify(repository, null, 2)}</pre>

      <hr />

      <h3>Negotiator Module</h3>
      <pre>{JSON.stringify(negotiator, null, 2)}</pre>

      <hr />

      <h3>Intelligence Hub</h3>
      <pre>{JSON.stringify(intelligence, null, 2)}</pre>

      <hr />

      <h3>Invite User</h3>

      <input
        type="email"
        placeholder="user email"
        value={inviteEmail}
        onChange={(e) => setInviteEmail(e.target.value)}
      />

      <button onClick={handleInvite}>
        Invite
      </button>

      <p>{inviteResult}</p>

    </div>
  );
}

export default Dashboard;