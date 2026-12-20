import { useState } from "react";

export function UserCard({ user }) {
  const [showDetail, setShowDetail] = useState(false);
  const showDetails = () => {
    // setShowDetail(!showDetail);
    setShowDetail((prev) => !prev);
  };
  return (
    <div
      style={{
        backgroundColor: "#1e1e1e",
        color: "white",
        // padding: "20px",
        margin: "5px",
        width: "400px",
      }}
    >
      <div
        style={{
          display: "flex",
          margin: "10px",
          padding: "10px",
          gap: "10px",
          // alignItems: "center",
        }}
      >
        <div>
          <img src={user.image} alt={`${user.firstName} ${user.lastName}`} />
        </div>
        <div>
          <p
            style={{
              // display: "flex",
              alignItems: "center",
              gap: "10px",
              fontSize: "16px",
              margin: 0,
            }}
          >
            {user.firstName} {user.lastName}
          </p>
          <p
            style={{
              fontSize: "12px",
              margin: 0,
            }}
          >
            {user.university}
          </p>
          <button onClick={showDetails}>{showDetail ? "Hide Details" : "Show Details"}</button>
          {showDetail && (
            <>
              <p
                style={{
                  fontSize: "12px",
                  margin: 0,
                }}
              >
                {user.address.address}, {user.address.city}, {user.address.state},{" "}
                {user.address.postalCode}
              </p>
              <p
                style={{
                  fontSize: "12px",
                  margin: 0,
                }}
              >
                {user.birthDate},
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
