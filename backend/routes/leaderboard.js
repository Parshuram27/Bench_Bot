const express = require('express');
const router = express.Router();
const Benchmark = require('../models/Benchmark');

// Get leaderboard data
router.get('/', async (req, res) => {
  try {
    const { sortBy = 'f1Score', order = 'desc' } = req.query;
    
    // Get completed benchmarks with results
    const benchmarks = await Benchmark.find({ 
      status: 'completed',
      'results.f1Score': { $exists: true }
    }).sort({ createdAt: -1 });

    // Sort by the specified metric
    const sortedBenchmarks = benchmarks.sort((a, b) => {
      const aValue = a.results[sortBy] || 0;
      const bValue = b.results[sortBy] || 0;
      return order === 'desc' ? bValue - aValue : aValue - bValue;
    });

    // Add ranking
    const leaderboard = sortedBenchmarks.map((benchmark, index) => ({
      rank: index + 1,
      id: benchmark._id,
      name: benchmark.name,
      description: benchmark.description,
      configuration: benchmark.configuration,
      results: benchmark.results,
      createdAt: benchmark.createdAt
    }));

    res.json(leaderboard);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get leaderboard statistics
router.get('/stats', async (req, res) => {
  try {
    const totalBenchmarks = await Benchmark.countDocuments();
    const completedBenchmarks = await Benchmark.countDocuments({ status: 'completed' });
    const runningBenchmarks = await Benchmark.countDocuments({ status: 'running' });
    const failedBenchmarks = await Benchmark.countDocuments({ status: 'failed' });

    // Get average metrics for completed benchmarks
    const completedResults = await Benchmark.find({ 
      status: 'completed',
      'results.f1Score': { $exists: true }
    });

    let avgMetrics = {
      accuracy: 0,
      precision: 0,
      recall: 0,
      f1Score: 0,
      latency: 0,
      throughput: 0,
      cost: 0
    };

    if (completedResults.length > 0) {
      const totals = completedResults.reduce((acc, benchmark) => {
        Object.keys(avgMetrics).forEach(key => {
          acc[key] += benchmark.results[key] || 0;
        });
        return acc;
      }, { ...avgMetrics });

      Object.keys(avgMetrics).forEach(key => {
        avgMetrics[key] = totals[key] / completedResults.length;
      });
    }

    res.json({
      totalBenchmarks,
      completedBenchmarks,
      runningBenchmarks,
      failedBenchmarks,
      avgMetrics
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
