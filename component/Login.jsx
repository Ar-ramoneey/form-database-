import { useFormContext } from "../contextAPI/FormContext";

export default function Login() {
  const handleLogin = (e) => {
    e.preventDefault();
  };
  const { username, setUsername, password, setPassword } = useFormContext();
  return (
    <div>
      <form
        onSubmit={handleLogin}
        className="flex flex-col gap-3 w-[400px] py-5  mt-6"
      >
        <input
          className="border-b focus:outline-none  py-4 px-2"
          value={username}
          type="text"
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          className="border-b focus:outline-none mb-5 py-4 px-2"
          value={password}
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button className="bg-gray-400 py-2 rounded-2xl hover:bg-gray-500 font-semibold text-[20px]">
          Login
        </button>
      </form>
    </div>
  );
}
