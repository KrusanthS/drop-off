const Task = require('../models/Task');
const User = require('../models/User');

const getGamificationStatus = async (req, res) => {
  const user = await User.findById(req.user._id);
  const tasks = await Task.find({ user: req.user._id });

  res.json({
    xp: user.xp,
    level: user.level,
    tasks
  });
};

const completeTask = async (req, res) => {
  const { taskId } = req.body;
  try {
    const task = await Task.findById(taskId);
    if (!task || task.user.toString() !== req.user._id.toString()) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (task.isCompleted) {
      return res.status(400).json({ message: 'Task already completed' });
    }

    task.isCompleted = true;
    task.completedAt = Date.now();
    await task.save();

    const user = await User.findById(req.user._id);
    user.xp += task.xpReward;
    
    const newLevel = Math.floor(user.xp / 100) + 1;
    if (newLevel > user.level) {
      user.level = newLevel;
    }
    await user.save();

    res.json({ message: 'Task completed', xpEarned: task.xpReward, currentXp: user.xp, currentLevel: user.level });
  } catch (error) {
    res.status(500).json({ message: 'Error completing task' });
  }
};

module.exports = { getGamificationStatus, completeTask };
