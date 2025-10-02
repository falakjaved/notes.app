export default function NoteItem({ note, onDelete }) {
  return (
    <li className="flex justify-between items-center bg-purple-50 p-3 rounded-lg shadow">
      <span className="text-gray-700">{note}</span>
      <button
        onClick={onDelete}
        className="text-red-500 hover:text-red-700 font-medium"
      >
        Delete
      </button>
    </li>
  );
}
