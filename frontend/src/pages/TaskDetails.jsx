import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { apiRequest } from "../services/api";

import StatusBadge from "../components/StatusBadge";
import AppLayout from "../components/AppLayout";

function TaskDetails() {
  const { taskId } = useParams();

  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const data = await apiRequest(`/tasks/${taskId}`);
        setTask(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTask();
  }, [taskId]);

  return (
    <AppLayout>
      <div className="mx-auto max-w-3xl">
        <div className="mb-6">
          <Link
            to="/tasks"
            className="font-medium text-blue-600 hover:underline"
          >
            ← Back to Tasks
          </Link>
        </div>

        <div className="rounded-xl bg-white p-8 shadow-sm">
          <h1 className="mb-6 text-2xl font-bold text-gray-800">
            Task Details
          </h1>

          {loading && <p className="text-gray-600">Loading task details...</p>}

          {error && (
            <p className="rounded-lg bg-red-100 p-3 text-red-700">{error}</p>
          )}

          {!loading && task && (
            <div className="space-y-6">
              <div>
                <p className="text-sm text-gray-500">Task Title</p>
                <h2 className="mt-1 text-xl font-semibold text-gray-800">
                  {task.title}
                </h2>
              </div>

              <div>
                <p className="text-sm text-gray-500">Description</p>
                <p className="mt-1 text-gray-700">
                  {task.description || "No description provided"}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Due Date</p>
                <p className="mt-1 font-medium text-gray-800">{task.dueDate}</p>
              </div>

              <div>
                <p className="mb-2 text-sm text-gray-500">Status</p>
                <StatusBadge status={task.status} />
              </div>

              <div>
                <p className="text-sm text-gray-500">Task ID</p>
                <p className="mt-1 text-gray-800">{task.id}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}

export default TaskDetails;
