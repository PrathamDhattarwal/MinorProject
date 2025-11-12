use ("HireSync");

db.users.find(
  { role: "institution" },
  { name: 1, email: 1, role: 1 }
)