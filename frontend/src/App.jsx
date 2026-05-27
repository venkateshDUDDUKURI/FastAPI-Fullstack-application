import { useEffect, useMemo, useState } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import AppShell from "./components/AppShell.jsx";
import AuthPanel from "./components/AuthPanel.jsx";
import Overview from "./components/Overview.jsx";
import Profile from "./components/Profile.jsx";
import StudentForm, { emptyStudent } from "./components/StudentForm.jsx";
import StudentTable from "./components/StudentTable.jsx";
import { api } from "./services/api.js";
import { clearSession, getStoredSession, saveSession } from "./utils/session.js";
import { downloadCsv } from "./utils/students.js";

export default function App() {
  const stored = getStoredSession();
  const [token, setToken] = useState(stored.token);
  const [profile, setProfile] = useState(stored.profile);
  const [activeView, setActiveView] = useState("overview");
  const [students, setStudents] = useState([]);
  const [loggedInUser, setLoggedInUser] = useState(profile?.email || "");
  const [draft, setDraft] = useState(emptyStudent);
  const [editingStudent, setEditingStudent] = useState(null);
  const [filter, setFilter] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (token) {
      loadProfile();
      loadStudents();
    }
  }, [token]);

  async function loadProfile() {
    try {
      const user = await api.getProfile(token);
      const nextProfile = {
        id: user.id,
        username: user.username,
        email: user.email,
      };
      saveSession(token, nextProfile);
      setProfile(nextProfile);
      setLoggedInUser(user.email);
    } catch (requestError) {
      if (requestError.message.toLowerCase().includes("token")) {
        logout();
      }
    }
  }

  async function loadStudents() {
    setLoading(true);
    setError("");

    try {
      const data = await api.getStudents(token);
      setStudents(data.students || []);
      setLoggedInUser(data.logged_in_user || profile?.email || "");
    } catch (requestError) {
      setError(requestError.message);
      if (requestError.message.toLowerCase().includes("token")) {
        logout();
      }
    } finally {
      setLoading(false);
    }
  }

  function authenticate(accessToken, userProfile) {
    saveSession(accessToken, userProfile);
    setToken(accessToken);
    setProfile(userProfile);
    setLoggedInUser(userProfile.email);
  }

  function logout() {
    clearSession();
    setToken("");
    setProfile(null);
    setStudents([]);
    setActiveView("overview");
  }

  function startEdit(student) {
    setEditingStudent(student);
    setDraft({
      name: student.name,
      age: String(student.age),
    });
    setActiveView("students");
  }

  function cancelEdit() {
    setEditingStudent(null);
    setDraft(emptyStudent);
  }

  async function saveStudent(payload) {
    setSaving(true);
    setError("");

    try {
      if (editingStudent) {
        await api.updateStudent(token, editingStudent.id, payload);
      } else {
        await api.createStudent(token, payload);
      }

      cancelEdit();
      await loadStudents();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  async function deleteStudent(id) {
    const confirmed = window.confirm("Delete this student record?");
    if (!confirmed) return;

    setError("");
    try {
      await api.deleteStudent(token, id);
      setStudents((current) => current.filter((student) => student.id !== id));
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  const visibleStudents = useMemo(() => {
    return students
      .filter((student) => student.name.toLowerCase().includes(filter.toLowerCase()))
      .sort((a, b) => {
        if (sortBy === "age" || sortBy === "id") {
          return Number(a[sortBy]) - Number(b[sortBy]);
        }
        return a.name.localeCompare(b.name);
      });
  }, [filter, sortBy, students]);

  if (!token) {
    return <AuthPanel onAuthenticated={authenticate} />;
  }

  return (
    <AppShell
      activeView={activeView}
      onExport={() => downloadCsv(visibleStudents)}
      onLogout={logout}
      onViewChange={setActiveView}
      profile={profile}
      studentCount={students.length}
    >
      {error && (
        <div className="notice error banner">
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      {loading && (
        <div className="notice info banner">
          <RefreshCw className="spin" size={18} />
          Loading student records
        </div>
      )}

      {activeView === "overview" && <Overview students={students} />}

      {activeView === "students" && (
        <div className="student-layout">
          <StudentForm
            draft={draft}
            editingStudent={editingStudent}
            loading={saving}
            onCancelEdit={cancelEdit}
            onChange={setDraft}
            onSubmit={saveStudent}
          />
          <StudentTable
            filter={filter}
            onDelete={deleteStudent}
            onEdit={startEdit}
            onFilterChange={setFilter}
            onSortChange={setSortBy}
            sortBy={sortBy}
            students={visibleStudents}
          />
        </div>
      )}

      {activeView === "profile" && (
        <Profile loggedInUser={loggedInUser} profile={profile} token={token} />
      )}
    </AppShell>
  );
}
