import AuthLayout from "../layouts/AuthLayout";
import Input from "../components/Input";
import Button from "../components/Button";

function Login() {
  return (
    <AuthLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white">
            Welcome Back
          </h1>

          <p className="text-zinc-400 mt-2">
            Login to your account
          </p>
        </div>

        <div className="space-y-4">
          <Input
            type="email"
            placeholder="Enter your email"
          />

          <Input
            type="password"
            placeholder="Enter your password"
          />

          <Button title="Login" />
        </div>
      </div>
    </AuthLayout>
  );
}

export default Login;