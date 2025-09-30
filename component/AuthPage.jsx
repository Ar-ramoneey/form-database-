import Login from "./Login";
import Register from "./Register";
import { useFormContext } from "../contextAPI/FormContext";

function AuthPage() {
  const { activeTab, setActiveTab } = useFormContext();
  return (
    <div className="bg-[url(../src/assets/white.jpg)] bg-cover bg-center h-screen flex flex-col items-center justify-center">
      <div className="border border-white backdrop-blur-md shadow-lg rounded-2xl p-10 flex flex-col items-center ">
        <div className="flex items-center justify-center bg-gray-300 space-x-4 mb-6  mx-auto rounded-2xl ">
          <button
            onClick={() => setActiveTab("login")}
            className={`text-md font-semibold px-9 py-2 rounded-2xl w-[50%] ${
              activeTab === "login" ? "bg-gray-400" : "bg-trasparent"
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setActiveTab("register")}
            className={`text-md font-semibold px-9 py-2 rounded-2xl w-[50%] ${
              activeTab === "register" ? "bg-gray-400" : "bg-trasparent"
            }`}
          >
            Register
          </button>
        </div>
        {activeTab === "login" && (
          <div className="text-center">
            <h1 className="text-3xl font-semibold mb-3">Welcome</h1>
            <p className="text-xl ">Please login to your account</p>
          </div>
        )}
        {activeTab === "register" && (
          <div className="text-center">
            <h1 className="text-3xl font-semibold mb-3">Welcome</h1>
            <p className="text-xl ">Create a new account</p>
          </div>
        )}
        {activeTab === "login" ? <Login /> : <Register />}
      </div>
    </div>
  );
}

export default AuthPage;
