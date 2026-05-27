import { Edit3, Search, Trash2, Users } from "lucide-react";
import { getAgeBand } from "../utils/students.js";

export default function StudentTable({
  filter,
  onDelete,
  onEdit,
  onFilterChange,
  onSortChange,
  sortBy,
  students,
}) {
  return (
    <section className="table-panel">
      <div className="table-toolbar">
        <div>
          <h2>Student roster</h2>
          <p>{students.length} matching records</p>
        </div>

        <div className="toolbar-controls">
          <label className="search-box">
            <Search size={17} />
            <input
              value={filter}
              onChange={(event) => onFilterChange(event.target.value)}
              placeholder="Search"
            />
          </label>

          <select value={sortBy} onChange={(event) => onSortChange(event.target.value)}>
            <option value="name">Name</option>
            <option value="age">Age</option>
            <option value="id">ID</option>
          </select>
        </div>
      </div>

      {students.length ? (
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Age</th>
                <th>Level</th>
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>#{student.id}</td>
                  <td>
                    <strong>{student.name}</strong>
                  </td>
                  <td>{student.age}</td>
                  <td>
                    <span className="status-pill">{getAgeBand(Number(student.age))}</span>
                  </td>
                  <td>
                    <div className="row-actions">
                      <button
                        type="button"
                        className="icon-button"
                        onClick={() => onEdit(student)}
                        aria-label={`Edit ${student.name}`}
                        title="Edit"
                      >
                        <Edit3 size={17} />
                      </button>
                      <button
                        type="button"
                        className="icon-button danger"
                        onClick={() => onDelete(student.id)}
                        aria-label={`Delete ${student.name}`}
                        title="Delete"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-state">
          <Users size={32} />
          <h3>No students found</h3>
          <p>Adjust the search or add a new student record.</p>
        </div>
      )}
    </section>
  );
}
