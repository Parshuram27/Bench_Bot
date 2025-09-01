const express = require('express');
const router = express.Router();
const Benchmark = require('../models/Benchmark');

// Get all benchmarks
router.get('/', async (req, res) => {
  try {
    const benchmarks = await Benchmark.find().sort({ createdAt: -1 });
    res.json(benchmarks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get benchmark by ID
router.get('/:id', async (req, res) => {
  try {
    const benchmark = await Benchmark.findById(req.params.id);
    if (!benchmark) {
      return res.status(404).json({ message: 'Benchmark not found' });
    }
    res.json(benchmark);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new benchmark
router.post('/', async (req, res) => {
  try {
    const benchmark = new Benchmark(req.body);
    const savedBenchmark = await benchmark.save();
    res.status(201).json(savedBenchmark);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update benchmark
router.put('/:id', async (req, res) => {
  try {
    const benchmark = await Benchmark.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!benchmark) {
      return res.status(404).json({ message: 'Benchmark not found' });
    }
    res.json(benchmark);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete benchmark
router.delete('/:id', async (req, res) => {
  try {
    const benchmark = await Benchmark.findByIdAndDelete(req.params.id);
    if (!benchmark) {
      return res.status(404).json({ message: 'Benchmark not found' });
    }
    res.json({ message: 'Benchmark deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Run benchmark (simulate benchmark execution)
router.post('/:id/run', async (req, res) => {
  try {
    const benchmark = await Benchmark.findById(req.params.id);
    if (!benchmark) {
      return res.status(404).json({ message: 'Benchmark not found' });
    }

    // Update status to running
    benchmark.status = 'running';
    await benchmark.save();

    // Simulate benchmark execution (in real implementation, this would trigger actual RAG evaluation)
    setTimeout(async () => {
      try {
        // Simulate results (replace with actual benchmark logic)
        const simulatedResults = {
          accuracy: Math.random() * 0.3 + 0.7, // 70-100%
          precision: Math.random() * 0.3 + 0.7,
          recall: Math.random() * 0.3 + 0.7,
          f1Score: Math.random() * 0.3 + 0.7,
          latency: Math.random() * 500 + 100, // 100-600ms
          throughput: Math.random() * 50 + 10, // 10-60 queries/sec
          cost: Math.random() * 0.1 + 0.01 // $0.01-0.11 per query
        };

        benchmark.results = simulatedResults;
        benchmark.status = 'completed';
        await benchmark.save();
      } catch (error) {
        benchmark.status = 'failed';
        await benchmark.save();
      }
    }, 5000); // 5 second delay to simulate processing

    res.json({ message: 'Benchmark started', benchmark });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
