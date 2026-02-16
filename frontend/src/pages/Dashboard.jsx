import { useEffect, useState } from "react";
import API from "../api";

const Dashboard = () => {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        // Maan lo hamare paas backend mein /auth/me ya /users/profile hai
        const { data } = await API.get("/auth/me");
        setProfile(data);
      } catch (err) {
        console.log("Auth failed or token expired");
      }
    };
    fetchProfile();
  }, []);

  return (
    <div style={{ padding: "100px 20px", color: "white" }}>
      <h1>User Dashboard</h1>
      <div
        className="feature-card"
        style={{ maxWidth: "500px", margin: "20px auto" }}
      >
        {profile ? (
          <div style={{ textAlign: "left" }}>
            <p>
              <strong>Name:</strong> {profile.name}
            </p>
            <p>
              <strong>Email:</strong> {profile.email}
            </p>
            <p>
              <strong>Account Status:</strong> ✅ Verified
            </p>
          </div>
        ) : (
          <p>Loading your profile securely...</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
