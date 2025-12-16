import { useEffect, useState } from "react";
import { User } from "./types/genericTypes";
import { Users } from "./components/users";
import { FavoriteUsers } from "./components/favoriteUsers";
import { UserModal } from "./components/userModal";
import { useDebounce } from "./hooks/useDebounce";
import { fetchCharacters } from "./api/charactersApi";
import "./main.css";

export function Main() {
  const [users, setUsers] = useState<User[]>([]);
  const [favorites, setFavorites] = useState<User[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [noResults, setNoResults] = useState(false);

  const debouncedSearch = useDebounce(searchTerm);

  useEffect(() => {
    fetchCharacters(page, debouncedSearch)
      .then((res) => {
        setUsers(res.results);
        setTotalPages(res.pages);
        setNoResults(res.results.length === 0);
      })
      .catch(() => {
        setUsers([]);
        setNoResults(true);
      });
  }, [page, debouncedSearch]);

  const toggleFavorite = (user: User) => {
    setFavorites((prev) =>
      prev.some((u) => u.id === user.id)
        ? prev.filter((u) => u.id !== user.id)
        : [...prev, user]
    );
  };

  const isFavorite = (id: number) =>
    favorites.some((u) => u.id === id);

  return (
    <div className="appContainer">
      <Users
        data={users}
        page={page}
        totalPages={totalPages}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        setPage={setPage}
        onToggleFavorite={toggleFavorite}
        isFavorite={isFavorite}
        onSelectUser={setSelectedUser}
        noResults={noResults}
      />

      <FavoriteUsers
        data={favorites}
        onToggleFavorite={toggleFavorite}
      />

      {selectedUser && (
        <UserModal user={selectedUser} onClose={() => setSelectedUser(null)} />
      )}
    </div>
  );
}
