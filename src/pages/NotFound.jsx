import { Link } from "react-router-dom";
import StatePanel from "../components/StatePanel.jsx";

export default function NotFound() {
  return (
    <StatePanel
      icon={<img className="state__image" src="/assets/states/not-found.png" alt="" />}
      title="404 - Page Not Found"
      message="The page you're looking for doesn't exist."
    >
      <Link to="/" className="btn btn--dark">Go Back Home</Link>
    </StatePanel>
  );
}
