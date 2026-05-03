import React from "react";
import UseInput from "./UseInput";

const CustomhookForm = () => {
  const [name, nameOnChange] = UseInput("");
  const [email, emailOnChange] = UseInput("");
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("a", name, email);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          className="border rounded text-center"
          type="text"
          placeholder="name"
          defaultValue={name}
          onChange={nameOnChange}
        />
        <input
          className="border rounded text-center"
          type="text"
          placeholder="email"
          defaultValue={email}
          onChange={emailOnChange}
        />
        <br />
        <input
          className="bg-green-400 px-2 rounded "
          type="submit"
          value="Submit"
        />
      </form>
    </div>
  );
};

export default CustomhookForm;
