import { redirect } from "react-router-dom";

const getUser = () => JSON.parse(localStorage.getItem("user"));

export const requireAuth = () => {
  const user = getUser();

  if (!user || !user.username) {
    return redirect("/signIn");
  }

  return null;
};

export const redirectToDashboard = () => redirect("/dashboard");

export const redirectIfAuthenticated = () => {
  const user = getUser();

  if (user && user.username) {
    return redirect("/dashboard");
  }

  return null;
};
