import { useState } from "react";

import "./App.css";
import CustomhookForm from "./CustomhookForm";

function App() {
  // const [password, setPassword] = useState("");
  // const [error, setError] = useState("");
  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   const data = e.target;
  //   const name = data.name.value;
  //   const password = data.password.value;
  //   const email = data.email.value;
  //   console.log(password);
  //      if (password.length < 6) {
  //     setError("Password must be latters ");
  //   }
  //   else{
  //     setError("")
  //   }
  // };

  // const handleOnChange = (e) => {
  //   console.log(e.target.value);
  //   setPassword(e.target.value);

    // if (password.length < 6) {
    //   setError("Password must be latters ");
    // }
    // else{
    //   setError("")
    // }
  // };
  // const hangleAction = (FormData) =>{
  // console.log(FormData.get("name"));
  // console.log(FormData.get("phone"));
  // console.log(FormData.get("email"));
  // }

  return (
    <>
      <div>
        {/* <form className="flex flex-col gap-4 p-10" onSubmit={handleSubmit}>
          <input
            name="name"
            type="text"
            placeholder="Your Name"
            className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
          />
          <input
            name="email"
            type="email"
            placeholder="Email Address"
            className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
          />

          <input
            name="password"
            type="password"
            defaultValue={password}
            onChange={handleOnChange}
            placeholder="Password"
            className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
          />

          <input
            className="bg-amber-400 hover:bg-amber-500 text-white font-medium py-2 rounded-lg transition duration-300"
            type="submit"
            value="Submit"
          />
        </form>

        <p className="text-red-500 text-center font-mono">{error}</p> */}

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
        <CustomhookForm></CustomhookForm>
      </div>
    </>
  );
}

export default App;
