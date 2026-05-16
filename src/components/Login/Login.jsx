import './Login.css'
import { useNavigate } from 'react-router-dom';
import Form from '../Form/Form';
import { useState } from 'react';

const Login = () => {
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const sendUserData = (user) => {
    const availableUsers = JSON.parse(localStorage.getItem("availableUsers")) || [];

    const isAvailableUser = availableUsers.some(available =>
      available.username === user.username &&
      available.password === user.password);

    if (isAvailableUser) {
      localStorage.setItem("user", JSON.stringify(user));
      navigate("/dashboard");
    } else {
      setError("User not found in the system");
    }
  };

  return (
    <>
      <Form
        info={{
          field1: "Sign in",
          field2: "Go to registration",
          href: "/register",
          error
        }}
        setError={setError}
        sendUserData={sendUserData}
      />
    </>
  )
}

export default Login;