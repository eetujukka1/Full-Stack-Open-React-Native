import { useNavigate } from "react-router-native";
import { useEffect } from "react";
import useSignOut from "../hooks/useSignout";

const SignOut = () => {
  const signOut = useSignOut();
  const navigate = useNavigate();
  useEffect(() => {
    signOut();
    navigate('/');

  }, [])

  return (
    <></>
  )
};

export default SignOut;