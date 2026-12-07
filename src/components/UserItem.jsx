import { Link } from "react-router-dom";

function UserItem({ user }) {
  return (
    <Link to={`/users/${user.id}`} className="user-card">
      <div className="user-avatar">
        {user.name.charAt(0)}
      </div>

      <div className="user-info">
        <h3>{user.name}</h3>
        <p>@{user.username}</p>
        <span>{user.email}</span>
      </div>

      <div className="user-arrow">→</div>
    </Link>
  );
}

export default UserItem;