import './Register.css'
import { useNavigate } from 'react-router-dom';
import Form from '../Form/Form';
import { useState } from 'react';

const Register = () => {
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const sendUserData = (user) => {
    const availableUsers = JSON.parse(localStorage.getItem("availableUsers")) || [];

    const isAvailableUser = availableUsers.some(available => available.username === user.username);

    if (isAvailableUser) {
      setError("A user with this username already exists");
    } else {
      availableUsers.push(user);

      localStorage.setItem("availableUsers", JSON.stringify(availableUsers));
      localStorage.setItem("user", JSON.stringify(user));
      navigate("/dashboard");
    }
  };

  return (
    <>
      <Form
        info={{
          field1: "Register and sign in",
          field2: "Go to sign in",
          href: "/signIn",
          error
        }}
        setError={setError}
        sendUserData={sendUserData}
      />
    </>
  )
}

export default Register;