import { useState } from "react";

const  UserForm=()=> {
  const [form, setForm] = useState({
    email: "",
    phone: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));

    let error = "";

    if (name === "email" && !value.includes("@")) {
      error = "Email must contain @";
    }

    if (name === "phone" && !/^\d{10}$/.test(value)) {
      error = "Phone must be 10 digits";
    }

    setErrors((prev) => ({
      ...prev,
      [name]: error
    }));
  };

  return (
    <form>
      <input
        type="text"
        name="email"
        value={form.email}
        onChange={handleChange}
      />
      {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}

      <input
        type="text"
        name="phone"
        value={form.phone}
        onChange={handleChange}
      />
      {errors.phone && <p style={{ color: "red" }}>{errors.phone}</p>}
    </form>
  );
}

export default UserForm;
