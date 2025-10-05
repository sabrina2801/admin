import { AxiosS, SaveToken } from "../utils/token";
import { jwtDecode } from "jwt-decode";
import { Loader } from "lucide-react";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import img1 from "../image/Group 1116606595 (2).png";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorUser, setErrorUser] = useState("");
  const navigate = useNavigate();

  async function Login(user: object) {
    try {
      setLoading(true);
      const { data } = await AxiosS.post(`/Account/login`, user);
      SaveToken(data.data);
      let decoded = jwtDecode(data.data)[
        "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
      ];
      if (decoded == "SuperAdmin") {
        setTimeout(() => {
          setLoading(false);
          navigate("/dashboard");
        }, 1000);
      } else {
        setErrorUser("You're not admin");
        setLoading(false);
        console.error("ERROR");
      }
    } catch (error) {
      setError("Invalid password or username");
      setLoading(false);
      console.log(error);
    }
  }

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    Login({ userName, password });
  };

  return (
    <div className="flex">



    <div className="w-[50%] bg-gray-900 pl-[100px] pt-[270px] h-screen">
<h1 className="text-[40px]  text-gray-200 tracking-tight ">
  Welcome to admin panel
</h1>






      <img className="w-[320px]" src={img1} alt="" />

    </div>







     <div className="w-[50%] bg-white text-black h-[100vh] justify-self-end flex justify-center items-center">
        <div className="">
          <h2 className="font-bold text-[24px]">Login</h2>
          <form
            onSubmit={handleLogin}
            className="flex flex-col gap-[20px] mt-[20px] text-center"
            action=""
          >
            <input
              type="text"
              className="w-[400px] h-[56px] border-[1px] border-[#E5E5E5] rounded-[4px] pl-[16px]"
              placeholder="Email"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
            />
            <div className="relative w-[400px]">
              <input
                type={showPassword ? "text" : "password"}
                className="w-full h-[56px] border-[1px] border-[#E5E5E5] rounded-[4px] pl-[16px] pr-[40px]"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <div
                className="absolute right-[12px] top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEye /> : <FaEyeSlash />}
              </div>
            </div>
            {error && <p className="text-red-500">{error}</p>}
            {errorUser && !error && <p className="text-red-500">{errorUser}</p>}
            <a className="text-blue-500 font-semibold" href="">
              Forgot password?
            </a>
            <button
              className={`w-[400px] h-[56px] ${
                loading ? "bg-blue-200" : "bg-blue-500"
              } text-white rounded-[4px] cursor-pointer flex justify-center items-center`}
              type="submit"
              disabled={loading}
            >
              {loading ? <Loader /> : "Log in"}
            </button>
          </form>
        </div>
      </div>
     
    </div>
  );
};

export default Login;
