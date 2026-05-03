import { useState } from "react";

import "./App.css";

function App() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const data = e.target;
    const name = data.name.value;
    const phone = data.phone.value;
    const email = data.email.value;
    console.log(name,phone,email);
  };
  // const hangleAction = (FormData) =>{
  // console.log(FormData.get("name"));
  // console.log(FormData.get("phone"));
  // console.log(FormData.get("email"));
  // }

  return (
    <>
      <div>
        <form className="flex flex-col gap-4 p-10"  onSubmit={handleSubmit}>
          <input
            name="name"
            type="text"
            placeholder="Your Name"
            className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
          />

          <input
            name="phone"
            type="number"
            placeholder="Phone Number"
            className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
          />

          <input
            name="email"
            type="email"
            placeholder="Email Address"
            className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
          />
<input  className="bg-amber-400 hover:bg-amber-500 text-white font-medium py-2 rounded-lg transition duration-300" type="submit" value="Submit" />
          
        </form>

         {/* <form action={hangleAction} className="flex flex-col gap-4 p-10"  >
          <input
            name="name"
            type="text"
            placeholder="Your Name"
            className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
          />

          <input
            name="phone"
            type="number"
            placeholder="Phone Number"
            className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
          />

          <input
            name="email"
            type="email"
            placeholder="Email Address"
            className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
          />
<input  className="bg-amber-400 hover:bg-amber-500 text-white font-medium py-2 rounded-lg transition duration-300" type="submit" value="Submit" />
          
        </form> */}
      </div>
    </>
  );
}

export default App;
