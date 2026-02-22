import { auth } from "../firebase";
import { useAuthState } from "react-firebase-hooks/auth";



export default function UserIcon() {
    const [user] = useAuthState(auth);
  return (
    <img
  src={user.photoURL}
  width="33"
  height="33"
  alt="icon"
  style={{ borderRadius: "50%", objectFit: "cover" }}
/>
  );
}