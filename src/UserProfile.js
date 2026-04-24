import React from "react";

// Functional component that receives "name" as props
function UserProfile({ name }) {
  
  return (
    <div style={{ border: "1px solid gray", padding: "10px", marginTop: "20px" }}>
      
      {/* Heading for the component */}
      <h2>User Profile</h2>

      {/* Displaying the name from props */}
      <p><b>Name:</b> {name}</p>

    </div>
  );
}

export default UserProfile;