import { useEffect, useState } from "react";
import AuthLayout from "../../components/layouts/AuthLayout";
import { loginService } from "../../services/auth.service";
import { useNavigate } from "react-router-dom";

export default function SignIn() {
  const [input, setInput] = useState({
    username: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const user = localStorage.getItem("user");
  const token = JSON.parse(user!)?.accessToken;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await loginService(input.username, input.password);

      localStorage.setItem("user", JSON.stringify(data));

      navigate("/dashboard");
    } catch (err: any) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleChangeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    if (token) navigate("/dashboard");
  }, [token, navigate]);

  return (
    <AuthLayout type="Sign In" onSubmit={handleSubmit} loading={loading}>
      <label
        htmlFor="username"
        className="flex flex-col gap-2 text-sm font-semibold"
      >
        Username
        <input
          name="username"
          type="text"
          placeholder="Username"
          id="username"
          value={input.username}
          className="w-full border rounded-sm px-3 py-2 font-normal"
          onChange={handleChangeInput}
        />
      </label>
      <label
        htmlFor="password"
        className="flex flex-col gap-2 text-sm font-semibold"
      >
        Password
        <input
          name="password"
          type="password"
          placeholder="Alamat Password"
          id="password"
          value={input.password}
          className="w-full border rounded-sm px-3 py-2 font-normal"
          onChange={handleChangeInput}
        />
      </label>
      {error && <p className="mt-3 text-sm text-red-500">{error}</p>}
    </AuthLayout>
  );
}
