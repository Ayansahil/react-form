import React, { useState } from "react";
import Card from "./components/Card";

const App = () => {
  const [userName, setUserName] = useState("");
  const [userRole, setUserRole] = useState("");
  const [imageURL, setImageURL] = useState("");
  const [userDesc, setUserDesc] = useState("");

  const localData = JSON.parse(localStorage.getItem("all-users")) || [];
  const [allUsers, setAllUsers] = useState(localData);

  const submitHandler = (e) => {
    e.preventDefault();

    const oldUsers = [...allUsers];
    oldUsers.push({ userName, userRole, imageURL, userDesc });
    setAllUsers(oldUsers);

    localStorage.setItem("all-users", JSON.stringify(oldUsers));

    setUserName("");
    setUserRole("");
    setImageURL("");
    setUserDesc("");
  };

  const deleteHandler = (idx) => {
    const copyUsers = [...allUsers];
    copyUsers.splice(idx, 1);
    setAllUsers(copyUsers);
    localStorage.setItem("all-users", JSON.stringify(copyUsers));
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center gap-2 p-10">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="w-full max-w-md bg-zinc-900 p-8 rounded-2xl shadow-xl font-semibold flex flex-col gap-4"
      >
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
                 focus:outline-none focus:border-white transition text-lg"
        />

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

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {allUsers.map((elem, idx) => (
          <Card key={idx} idx={idx} elem={elem} deleteHandler={deleteHandler} />
        ))}
      </div>
    </div>
  );
};

export default App;
