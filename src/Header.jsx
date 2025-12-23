
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header>
      <nav>
        
        <Link to="/signup"><button>Signup</button></Link>
        
      </nav>
    </header>
  );
}
