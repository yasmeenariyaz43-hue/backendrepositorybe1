import { from } from '../config/Supabase.js';

// 1. Saari habits fetch karne ke liye
export async function getHabits(req, res) {
  try {
    const { data, error } = await from('habits')
      .select('*, habit_logs(*)');
    if (error) throw error;
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// 2. Nayi habit banane ke liye
export async function createHabit(req, res) {
  try {
    const { name, difficulty, user_id } = req.body;
    const { data, error } = await from('habits')
      .insert([{ name, difficulty, user_id }])
      .select();
    if (error) throw error;
    res.status(201).json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

// 3. Habit ko check/uncheck karne ke liye
export async function toggleLog(req, res) {
  try {
    const { habit_id, date } = req.body;
    const { data, error } = await from('habit_logs')
      .upsert([{ habit_id, completed_at: date }])
      .select();
    if (error) throw error;
    res.status(200).json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}
