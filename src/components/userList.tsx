import { User } from "../types/genericTypes";
import "./userList.css";

interface Props {
  data: User[];
  onToggleFavorite: (u: User) => void;
  isFavorite?: (id: number) => boolean;
  onSelectUser?: (u: User) => void;
  showRemove?: boolean;
}

export function UserList({
  data,
  onToggleFavorite,
  isFavorite,
  onSelectUser,
  showRemove = false,
}: Props) {
  return (
    <div className="userListContainer">
      {data.map((user) => (
        <div className="card" key={user.id}>
          <img
            className="img"
            src={user.image}
            alt={user.name}
            onClick={() => onSelectUser?.(user)}
          />
          <h3>{user.name}</h3>

          {showRemove ? (
            <button className="removeButton" onClick={() => onToggleFavorite(user)}>
              Remove
            </button>
          ) : (
            <button
              className={`favoriteButton ${
                isFavorite && isFavorite(user.id) ? "active" : ""
              }`}
              onClick={() => onToggleFavorite(user)}
            >
              {isFavorite && isFavorite(user.id) ? "★ Favorite" : "☆ Add"}
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
