// src/components/SignupForm.tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useAuthStore } from "../Store/auth";
import { useNavigate } from "react-router-dom";

const signupSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type SignupInput = z.infer<typeof signupSchema>;

export default function SignupForm() {
  const { login } = useAuthStore();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupInput>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = (data: SignupInput) => {
    const users = JSON.parse(localStorage.getItem("users") || "{}");

    if (users[data.username]) {
      alert("Username already exists. Please login.");
      return;
    }

    users[data.username] = data.password;
    localStorage.setItem("users", JSON.stringify(users));

    login(data.username);
    navigate("/feed");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4 w-80"
    >
      <input
        {...register("username")}
        placeholder="Username"
        className="p-2 border rounded"
      />
      {errors.username && (
        <p className="text-red-500 text-sm">{errors.username.message}</p>
      )}

      <input
        {...register("password")}
        type="password"
        placeholder="Password"
        className="p-2 border rounded"
      />
      {errors.password && (
        <p className="text-red-500 text-sm">{errors.password.message}</p>
      )}

      <button
        type="submit"
        className="bg-green-500 text-white p-2 rounded hover:bg-green-600 transition"
      >
        Signup
      </button>
    </form>
  );
}
