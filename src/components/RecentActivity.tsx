const activities = [
  {
    id: 1,
    user: "Sarah Johnson",
    action: "created a new project",
    target: "Marketing Campaign",
    time: "2 minutes ago",
    avatar: "SJ",
    color: "bg-blue-500",
  },
  {
    id: 2,
    user: "Mike Chen",
    action: "upgraded to",
    target: "Pro Plan",
    time: "15 minutes ago",
    avatar: "MC",
    color: "bg-green-500",
  },
  {
    id: 3,
    user: "Emily Davis",
    action: "completed task in",
    target: "Website Redesign",
    time: "1 hour ago",
    avatar: "ED",
    color: "bg-purple-500",
  },
  {
    id: 4,
    user: "James Wilson",
    action: "invited 3 members to",
    target: "Mobile App",
    time: "2 hours ago",
    avatar: "JW",
    color: "bg-orange-500",
  },
  {
    id: 5,
    user: "Lisa Park",
    action: "submitted feedback on",
    target: "Dashboard v2",
    time: "3 hours ago",
    avatar: "LP",
    color: "bg-pink-500",
  },
];

export default function RecentActivity() {
  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
      <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start gap-3">
            <div
              className={`w-8 h-8 rounded-full ${activity.color} flex items-center justify-center text-white text-xs font-medium shrink-0`}
            >
              {activity.avatar}
            </div>
            <div className="min-w-0">
              <p className="text-sm">
                <span className="font-medium">{activity.user}</span>{" "}
                <span className="text-muted-foreground">{activity.action}</span>{" "}
                <span className="font-medium">{activity.target}</span>
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {activity.time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
