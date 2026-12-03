let nextId = 3;

const tasks = [
  {
    id: 1,
    title: 'Complete project setup',
    description: 'Initialize node project and install express',
    status: 'completed',
    createdAt: '2026-12-03T10:00:00.000Z'
  },
  {
    id: 2,
    title: 'Test API endpoints',
    description: 'Check GET, POST, PUT and DELETE routes in Postman',
    status: 'pending',
    createdAt: '2026-12-03T11:30:00.000Z'
  }
];

function getNextId() {
  const current = nextId;
  nextId = nextId + 1;
  return current;
}

module.exports = {
  tasks: tasks,
  getNextId: getNextId
};