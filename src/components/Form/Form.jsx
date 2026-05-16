import { Box, Button, Container, TextField, Snackbar } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Form.css";

const Form = ({ info, setError, sendUserData }) => {
  const [user, setUser] = useState({
    username: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleRedirectTo = () => {
    navigate(`${info.href}`);
  };

  const handleChange = (e) => {
    setUser((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleLogin = (e) => {
    e.preventDefault();
    sendUserData(user);
  };

  return (
    <>
      <Snackbar
        open={info.error.length !== 0}
        autoHideDuration={6000}
        onClose={() => setError("")}
        message={info.error}
      />
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
      >
        <Container maxWidth="xs">
          <form
            onSubmit={handleLogin}
            style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
          >
            <TextField
              name="username"
              label="Login"
              required
              variant="outlined"
              value={user.username}
              onChange={handleChange}
            />
            <TextField
              name="password"
              label="Password"
              required
              type="password"
              variant="outlined"
              value={user.password}
              onChange={handleChange}
            />
            <Button variant="contained" color="primary" type="submit">
              {info.field1}
            </Button>

            <Button
              variant="outlined"
              color="primary"
              onClick={handleRedirectTo}>
              {info.field2}
            </Button>
          </form>
        </Container>
      </Box>
    </>
  );
};

export default Form;