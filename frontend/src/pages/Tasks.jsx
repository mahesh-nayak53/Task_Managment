import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { apiRequest } from "../services/api";

import StatusBadge from "../components/StatusBadge";
import AppLayout from "../components/AppLayout";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Search and filter states
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    dueDate: "",
    status: "TODO",
  });

  // Fetch tasks with search and filter
  const fetchTasks = async (
    searchValue = search,
    statusValue = statusFilter,
  ) => {
    try {
      setLoading(true);

      const params = new URLSearchParams();

      if (searchValue.trim()) {
        params.append("title", searchValue.trim());
      }

      if (statusValue) {
        params.append("status", statusValue);
      }

      const query = params.toString();
      const endpoint = query ? `/tasks?${query}` : "/tasks";

      const data = await apiRequest(endpoint);

      setTasks(data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Open form with existing task details
  const handleEdit = (task) => {
    setEditingId(task.id);

    setFormData({
      title: task.title,
      description: task.description || "",
      dueDate: task.dueDate,
      status: task.status,
    });

    setShowForm(true);
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      dueDate: "",
      status: "TODO",
    });

    setEditingId(null);
    setShowForm(false);
  };

  // Create or update task
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      if (editingId !== null) {
        await apiRequest(`/tasks/${editingId}`, {
          method: "PUT",
          body: JSON.stringify(formData),
        });
      } else {
        await apiRequest("/tasks", {
          method: "POST",
          body: JSON.stringify(formData),
        });
      }

      resetForm();
      await fetchTasks();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // Delete task
  const handleDelete = async (taskId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?",
    );

    if (!confirmed) return;

    try {
      setError("");

      await apiRequest(`/tasks/${taskId}`, {
        method: "DELETE",
      });

      await fetchTasks();
    } catch (err) {
      setError(err.message);
    }
  };

  // Reset search and filter
  const handleResetFilters = () => {
    setSearch("");
    setStatusFilter("");
    fetchTasks("", "");
  };

  return (
    <AppLayout>
      <div className="min-h-screen bg-gray-100 p-8">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">My Tasks</h1>
              <p className="mt-2 text-gray-500">
                Manage and track all your tasks.
              </p>
            </div>

            <button
              onClick={() => {
                resetForm();
                setShowForm(true);
              }}
              className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
            >
              + Add Task
            </button>
          </div>

          {/* Error */}
          {error && (
            <p className="mb-4 rounded-lg bg-red-100 p-3 text-red-700">
              {error}
            </p>
          )}

          {/* Add / Edit Task Form */}
          {showForm && (
            <div className="mb-8 rounded-xl bg-white p-6 shadow-sm">
              <h2 className="mb-5 text-xl font-semibold text-gray-800">
                {editingId !== null ? "Update Task" : "Create New Task"}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="mb-2 block font-medium text-gray-700">
                    Task Title
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Enter task title"
                    required
                    className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-medium text-gray-700">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Enter task description"
                    rows="3"
                    className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-medium text-gray-700">
                    Due Date
                  </label>
                  <input
                    type="date"
                    name="dueDate"
                    value={formData.dueDate}
                    onChange={handleChange}
                    min={new Date().toLocaleDateString("en-CA")}
                    required
                    className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-medium text-gray-700">
                    Status
                  </label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500"
                  >
                    <option value="TODO">Pending</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="COMPLETED">Completed</option>
                  </select>
                </div>

                <div className="flex gap-3">
                  <button
                    type="submit"
                    disabled={saving}
                    className="rounded-lg bg-blue-600 px-6 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
                  >
                    {saving
                      ? "Saving..."
                      : editingId !== null
                        ? "Update Task"
                        : "Save Task"}
                  </button>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="rounded-lg bg-gray-200 px-6 py-2 text-gray-700 hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Search and Filter */}
          <div className="mb-6 flex flex-col gap-4 rounded-xl bg-white p-5 shadow-sm sm:flex-row">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  fetchTasks(search, statusFilter);
                }
              }}
              placeholder="Search tasks by title..."
              className="flex-1 rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500"
            />

            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                fetchTasks(search, e.target.value);
              }}
              className="rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500"
            >
              <option value="">All Statuses</option>
              <option value="TODO">Pending</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="COMPLETED">Completed</option>
            </select>

            <button
              onClick={() => fetchTasks(search, statusFilter)}
              className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
            >
              Search
            </button>

            <button
              onClick={handleResetFilters}
              className="rounded-lg bg-gray-200 px-5 py-3 font-medium text-gray-700 hover:bg-gray-300"
            >
              Reset
            </button>
          </div>

          {/* Loading */}
          {loading && <p className="mb-4 text-gray-600">Loading tasks...</p>}

          {/* Task Table */}
          {!loading && (
            <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-sm text-gray-600">
                  <tr>
                    <th className="p-4">Title</th>
                    <th className="p-4">Description</th>
                    <th className="p-4">Due Date</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {tasks.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="p-8 text-center text-gray-500">
                        No tasks found.
                      </td>
                    </tr>
                  ) : (
                    tasks.map((task) => (
                      <tr
                        key={task.id}
                        className={`border-t border-gray-100 ${
                          task.dueDate &&
                          task.dueDate <
                            new Date().toLocaleDateString("en-CA") &&
                          task.status !== "COMPLETED"
                            ? "bg-red-50"
                            : ""
                        }`}
                      >
                        <td className="p-4 font-medium text-gray-800">
                          {task.title}
                        </td>

                        <td className="p-4 text-gray-600">
                          {task.description || "—"}
                        </td>

                        <td className="p-4 text-gray-600">{task.dueDate}</td>

                        <td className="p-4">
                          <StatusBadge status={task.status} />
                        </td>

                        <td className="p-4">
                          <div className="flex flex-wrap gap-2">
                            {/* View Details */}
                            <Link
                              to={`/tasks/${task.id}`}
                              className="rounded-lg bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700 hover:bg-blue-200"
                            >
                              View
                            </Link>

                            {/* Edit */}
                            <button
                              onClick={() => handleEdit(task)}
                              className="rounded-lg bg-yellow-100 px-4 py-2 text-sm font-medium text-yellow-700 hover:bg-yellow-200"
                            >
                              Edit
                            </button>

                            {/* Delete */}
                            <button
                              onClick={() => handleDelete(task.id)}
                              className="rounded-lg bg-red-100 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-200"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}

export default Tasks;
