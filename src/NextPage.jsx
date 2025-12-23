import { useLocation } from "react-router-dom";

export default function NextPage() {
  const location = useLocation();
  const message = location.state?.message;

  return (
    <div className="page">
      {message && <h1 className="big-message">{message}</h1>}
    </div>
  );
}

