import { AuthContext } from "../contexts/AuthContext";
import { useContext } from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Logout = () => {	
	const { logout } = useContext(AuthContext);
	const navigate = useNavigate();

	useEffect(() => {
		logout();
		navigate("/");
	}, []);

	return null;
};
export default Logout;