import { useState } from "react";
import { User } from "../types/genericTypes";
import { UserList } from "./userList";
import "./favoriteUsers.css";

interface Props {
  data: User[];
  onToggleFavorite: (u: User) => void;
}

export function FavoriteUsers({ data, onToggleFavorite }: Props) {
  const [page, setPage] = useState(1);
  const [bgColor, setBgColor] = useState("#ffffffcc");

  const pageSize = 10;
  const totalPages = Math.ceil(data.length / pageSize);
  const current = data.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="favoriteUsersContainer" style={{ backgroundColor: bgColor }}>
      <div className="favoritesHeader">
        <h2>Favorites</h2>
        <input
          type="color"
          value={bgColor}
          onChange={(e) => setBgColor(e.target.value)}
        />
      </div>

      {data.length === 0 ? (
        <p className="noResults">No favorites yet</p>
      ) : (
        <>
          <UserList data={current} onToggleFavorite={onToggleFavorite} showRemove />
          
          {totalPages > 1 && (
            <div className="pagination">
              <button
                className="pageButton"
                onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                disabled={page === 1}
              >
                Prev
              </button>
              <span className="pageInfo">{page} / {totalPages}</span>
              <button
                className="pageButton"
                onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
                disabled={page === totalPages}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
