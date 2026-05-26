

async function getUsers(): Promise<any[]> {
  const res = await fetch("/api/users", {
    cache: "force-cache",
  });

  if (!res.ok) {
    throw new Error("Błąd pobierania użytkowników");
  }

  return res.json();
}

export default async function UsersList() {
  const users = await getUsers();

  return (
    <div className="grid gap-4">
      {users.map((user) => (
        <div
          key={user.id}
          className="flex items-center gap-4 rounded-xl border p-4 shadow-sm"
        >
          <img
            src={user.avatar}
            alt={user.name}
            className="h-14 w-14 rounded-full"
          />

          <div>
            <h2 className="font-semibold">{user.name}</h2>
            <p className="text-sm text-gray-500">{user.email}</p>
            <span className="text-xs text-blue-600">{user.role}</span>
          </div>
        </div>
      ))}
    </div>
  );
}