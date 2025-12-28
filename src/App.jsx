import React, { useState } from "react";

const App = () => {
  const [userName, setUserName] = useState("");
  const [userRole, setUserRole] = useState("");
  const [imageURL, setImageURL] = useState("");
  const [userDesc, setUserDesc] = useState("");

  const [allUsers, setAllUsers] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    const oldUsers = [...allUsers];
    oldUsers.push({ userName, userRole, imageURL, userDesc });
    console.log(oldUsers);
    setAllUsers(oldUsers);

    setUserName("");
    setUserRole("");
    setImageURL("");
    setUserDesc("");
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center text-white">

      <form
        onSubmit={(e) => {
        submitHandler(e);
        }}
        className="w-full max-w-md bg-zinc-900 p-8 rounded-2xl shadow-xl font-semibold flex flex-col gap-5">

        <input
          value={userName}
          onChange={(e) => {
          setUserName(e.target.value);
          }}
          type="text"
          placeholder="Enter your name"
          className="w-full px-4 py-3 rounded-xl bg-zinc-800 border border-zinc-700 
                 focus:outline-none focus:border-white transition text-lg"
        />


        <input
          value={userRole}
          onChange={(e) => {
            setUserRole(e.target.value);
          }}
          type="text"
          placeholder="Enter role"
          className="w-full px-4 py-3 rounded-xl bg-zinc-800 border border-zinc-700 
                 focus:outline-none focus:border-white transition text-lg"
        />


        <input
          value={imageURL}
          onChange={(e) => {
          setImageURL(e.target.value);
          }}
          type="text"
          placeholder="Image URL"
          className="w-full px-4 py-3 rounded-xl bg-zinc-800 border border-zinc-700 
                 focus:outline-none focus:border-white transition text-lg"/>


        <input
          value={userDesc}
          onChange={(e) => {
          setUserDesc(e.target.value);
          }}
          type="text"
          placeholder="Enter description"
          className="w-full px-4 py-3 rounded-xl bg-zinc-800 border border-zinc-700 
                 focus:outline-none focus:border-white transition text-lg"
        />

        <button
          className="mt-3 cursor-pointer bg-teal-400 text-white py-3 rounded-xl text-lg font-medium
             hover:bg-white hover:text-black active:scale-95 transition-all duration-200"
        >
          Create User
        </button>
      </form>

    </div>
  );
};

export default App;
