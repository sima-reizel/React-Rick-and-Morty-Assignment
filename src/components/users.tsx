import { User } from "../types/genericTypes";
import { UserList } from "./userList";
import "./users.css";

interface Props {
  data: User[];
  page: number;
  totalPages: number;
  searchTerm: string;
  setSearchTerm: (s: string) => void;
  setPage: (n: number) => void;
  onToggleFavorite: (u: User) => void;
  isFavorite: (id: number) => boolean;
  onSelectUser: (u: User) => void;
  noResults: boolean;
}

export function Users({
  data,
  page,
  totalPages,
  searchTerm,
  setSearchTerm,
  setPage,
  onToggleFavorite,
  isFavorite,
  onSelectUser,
  noResults,
}: Props) {
  return (
    <div className="usersContainer">
      <input
        className="searchInput"
        value={searchTerm}
        placeholder="Search by name..."
        onChange={(e) => {
          setSearchTerm(e.target.value);
          setPage(1);
        }}
      />

      {noResults ? (
        <p className="noResults">No results found</p>
      ) : (
        <UserList
          data={data}
          onToggleFavorite={onToggleFavorite}
          isFavorite={isFavorite}
          onSelectUser={onSelectUser}
        />
      )}

      {totalPages > 1 && (
        <div className="pagination">
          <button className="pageButton" onClick={() => setPage(page - 1)} disabled={page === 1}>
            Prev
          </button>
          <span className="pageInfo">{page} / {totalPages}</span>
          <button className="pageButton" onClick={() => setPage(page + 1)} disabled={page === totalPages}>
            Next
          </button>
        </div>
      )}
    </div>
  );
}
