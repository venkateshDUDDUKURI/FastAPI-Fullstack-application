import { Loader2, Save, UserRoundPlus, X } from "lucide-react";

const emptyStudent = {
  name: "",
  age: "",
};

export default function StudentForm({
  draft,
  editingStudent,
  loading,
  onCancelEdit,
  onChange,
  onSubmit,
}) {
  const isEditing = Boolean(editingStudent);

  function updateField(event) {
    const { name, value } = event.target;
    onChange({ ...draft, [name]: value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit({
      name: draft.name.trim(),
      age: Number(draft.age),
    });
  }

  return (
    <section className="tool-panel" aria-label="Student form">
      <div className="panel-heading inline">
        <div>
          <h2>{isEditing ? "Edit student" : "Add student"}</h2>
          <p>{isEditing ? `Record #${editingStudent.id}` : "Create a new roster entry."}</p>
        </div>
        {isEditing && (
          <button
            type="button"
            className="icon-button"
            onClick={onCancelEdit}
            aria-label="Cancel edit"
            title="Cancel edit"
          >
            <X size={18} />
          </button>
        )}
      </div>

      <form className="form-stack compact-form" onSubmit={handleSubmit}>
        <label>
          <span>Name</span>
          <input
            required
            name="name"
            value={draft.name}
            onChange={updateField}
            placeholder="Student name"
          />
        </label>

        <label>
          <span>Age</span>
          <input
            required
            min="1"
            max="120"
            type="number"
            name="age"
            value={draft.age}
            onChange={updateField}
            placeholder="Age"
          />
        </label>

        <button className="primary-button" type="submit" disabled={loading}>
          {loading ? (
            <Loader2 className="spin" size={18} />
          ) : isEditing ? (
            <Save size={18} />
          ) : (
            <UserRoundPlus size={18} />
          )}
          {isEditing ? "Save changes" : "Add student"}
        </button>
      </form>
    </section>
  );
}

export { emptyStudent };
