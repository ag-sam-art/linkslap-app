import SignupForm from "../auth/SignupForm";

export default function SignupFormExample() {
  return (
    <SignupForm
      onSubmit={(data) => console.log("Signup:", data)}
      onLoginClick={() => console.log("Go to login")}
    />
  );
}
