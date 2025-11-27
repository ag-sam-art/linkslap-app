import LoginForm from "../auth/LoginForm";

export default function LoginFormExample() {
  return (
    <LoginForm
      onSubmit={(email, password) => console.log("Login:", email)}
      onSignupClick={() => console.log("Go to signup")}
      onForgotPassword={() => console.log("Forgot password")}
    />
  );
}
