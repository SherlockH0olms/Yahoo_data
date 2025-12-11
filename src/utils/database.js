// Database utility - In-memory storage (no SQLite dependency)
// For production, use a real database

import { fakeUsers } from '../data/fake-users.js';

// In-memory storage
const storage = {
  users: [...fakeUsers],
  sessions: [],
  attackLogs: [],
  stats: {
    total_simulated_records: '3000000000',
    data_size: '2.8 TB',
    breach_date: '2014-12-10',
    discovery_date: '2016-09-22'
  }
};

export function initDatabase() {
  return new Promise((resolve) => {
    console.log('✅ In-memory database initialized successfully');
    console.log(`📦 Loaded ${storage.users.length} fake users`);
    resolve(storage);
  });
}

export function getDatabase() {
  return {
    prepare: (sql) => ({
      run: (...args) => {
        // Simulate SQL operations
        if (sql.includes('INSERT INTO sessions')) {
          storage.sessions.push({
            id: args[0],
            attack_type: args[1],
            status: 'in_progress',
            started_at: new Date().toISOString()
          });
        } else if (sql.includes('INSERT INTO attack_logs')) {
          storage.attackLogs.push({
            session_id: args[0],
            step_number: args[2],
            step_name: args[3],
            data: args[4],
            timestamp: new Date().toISOString()
          });
        } else if (sql.includes('UPDATE sessions')) {
          const session = storage.sessions.find(s => s.id === args[0]);
          if (session) {
            session.status = 'completed';
            session.completed_at = new Date().toISOString();
          }
        }
        return { changes: 1 };
      },
      get: () => {
        if (sql.includes('COUNT(*)')) {
          return { count: storage.sessions.length };
        }
        return null;
      },
      all: () => {
        if (sql.includes('attack_type')) {
          const counts = {};
          storage.sessions.forEach(s => {
            counts[s.attack_type] = (counts[s.attack_type] || 0) + 1;
          });
          return Object.entries(counts).map(([type, count]) => ({
            attack_type: type,
            count
          }));
        }
        return [];
      }
    })
  };
}

export function closeDatabase() {
  console.log('Database connection closed');
}

export default { initDatabase, getDatabase, closeDatabase };
