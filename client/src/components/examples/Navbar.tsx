import Navbar from "../layout/Navbar";

export default function NavbarExample() {
  return (
    <Navbar
      onLoginClick={() => console.log("Login clicked")}
      onSignupClick={() => console.log("Signup clicked")}
      isLoggedIn={false}
    />
  );
}
