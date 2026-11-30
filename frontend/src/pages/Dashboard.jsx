import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { apiRequest } from "../services/api";
import AppLayout from "../components/AppLayout";

function Dashboard() {
  const { user } = useAuth();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const data = await apiRequest("/tasks/dashboard");
        setStats(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const cards = [
    {
      title: "Total Tasks",
      value: stats?.totalTasks,
      color: "bg-blue-100 text-blue-700",
      icon: "📋",
    },
    {
      title: "Pending",
      value: stats?.pendingTasks,
      color: "bg-yellow-100 text-yellow-700",
      icon: "⏳",
    },
    {
      title: "In Progress",
      value: stats?.inProgressTasks,
      color: "bg-purple-100 text-purple-700",
      icon: "⚡",
    },
    {
      title: "Completed",
      value: stats?.completedTasks,
      color: "bg-green-100 text-green-700",
      icon: "✓",
    },
    {
      title: "Overdue",
      value: stats?.overdueTasks,
      color: "bg-red-100 text-red-700",
      icon: "!",
    },
  ];

  // Calculate completion progress
  const completionPercentage =
    stats && stats.totalTasks > 0
      ? Math.round((stats.completedTasks / stats.totalTasks) * 100)
      : 0;

  const remainingTasks = stats ? stats.totalTasks - stats.completedTasks : 0;

  return (
    <AppLayout>
      <div className="min-h-screen bg-gray-100">
        <main className="mx-auto max-w-7xl p-8">
          {/* Dashboard Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-800">Dashboard</h2>

            <p className="mt-2 text-gray-500">
              Welcome back, {user?.name}! Here's your task overview.
            </p>
          </div>

          {/* Error */}
          {error && (
            <p className="mb-5 rounded-lg bg-red-100 p-3 text-red-700">
              {error}
            </p>
          )}

          {/* Loading */}
          {loading && <p className="text-gray-600">Loading dashboard...</p>}

          {/* Dashboard Content */}
          {!loading && stats && (
            <>
              {/* Statistics Cards */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {cards.map((card) => (
                  <div
                    key={card.title}
                    className="rounded-xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-gray-500">{card.title}</p>

                      <span
                        className={`rounded-lg px-3 py-2 text-xl ${card.color}`}
                      >
                        {card.icon}
                      </span>
                    </div>

                    <h3 className="mt-5 text-4xl font-bold text-gray-800">
                      {card.value}
                    </h3>
                  </div>
                ))}
              </div>

              {/* Task Completion Progress */}
              <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">
                      Task Completion Progress
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      Track your overall productivity.
                    </p>
                  </div>

                  <span className="text-2xl font-bold text-blue-600">
                    {completionPercentage}%
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="h-4 w-full overflow-hidden rounded-full bg-gray-200">
                  <div
                    className="h-full rounded-full bg-blue-600 transition-all duration-700"
                    style={{
                      width: `${completionPercentage}%`,
                    }}
                  ></div>
                </div>

                {/* Completed and Remaining */}
                <div className="mt-4 flex justify-between text-sm text-gray-600">
                  <span>Completed: {stats.completedTasks}</span>

                  <span>Remaining: {remainingTasks}</span>
                </div>

                {/* Motivational Message */}
                <p className="mt-5 text-sm font-medium text-gray-700">
                  {completionPercentage === 100 && stats.totalTasks > 0
                    ? "Excellent! All your tasks are completed."
                    : completionPercentage >= 70
                      ? "Great progress! You're almost there."
                      : completionPercentage >= 40
                        ? "Good work! Keep moving forward."
                        : "Keep going! Every completed task counts."}
                </p>
              </div>

              {/* Quick Actions */}
              <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
                <h3 className="text-xl font-semibold text-gray-800">
                  Quick Actions
                </h3>

                <p className="mt-2 text-gray-500">
                  Manage your daily activities from here.
                </p>

                <div className="mt-5">
                  <Link
                    to="/tasks"
                    className="inline-block rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700"
                  >
                    Manage My Tasks →
                  </Link>
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </AppLayout>
  );
}

export default Dashboard;
