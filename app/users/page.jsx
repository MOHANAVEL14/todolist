"use client";
import { useEffect, useState } from "react";
function User() {
  const [UserData, SetUserData] = useState([0]);
  const [UserId, SetUserId] = useState();

  useEffect(() => {
    async function fecthUser() {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${UserId}`
      );
      const data = await response.json();
      console.log(data);
      SetUserData(data);
    }
    fecthUser();
  }, [UserId]);

  return (
    <>
      <div className="b">
        <br />
        <button
          onClick={(e) => {
            SetUserId(e.target.value);
          }}
        >
          Click
        </button>
        <br />
        <br />
        {UserData?.length ? (
          UserData.map((user, index) => (
            <h2 key={index}>
              {user.id}. {user.name}
            </h2>
          ))
        ) : (
          <div id="use">
          <h3>Click to find the users</h3>
          </div>
        )}
        <div id="us">

        </div>
      </div>
    </>
  );
}
export default User;