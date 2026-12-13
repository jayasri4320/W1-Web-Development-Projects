
function Card({ name, course, onDelete }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p>Course: {course}</p>

      <button onClick={onDelete} className="delete-btn">
        Delete
      </button>
    </div>
  );
}

export default Card;
