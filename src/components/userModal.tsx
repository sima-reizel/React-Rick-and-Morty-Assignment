import { User } from "../types/genericTypes";
import "./userModal.css";

interface UserModalProps {
  user: User;
  onClose: () => void;
}

export function UserModal({ user, onClose }: UserModalProps) {
  return (
    <div className="modalOverlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="closeButton" onClick={onClose}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <img className="modalImg" src={user.image} alt={user.name} />

        <h2>{user.name}</h2>
        <p><strong>Status:</strong> {user.status}</p>
        <p><strong>Gender:</strong> {user.gender}</p>
        <p><strong>Species:</strong> {user.species}</p>
        <p><strong>Episodes:</strong> {user.episode.length}</p>
        <p>
          <strong>Origin:</strong> {user.origin.name} 
        </p>
      </div>
    </div>
  );
}

