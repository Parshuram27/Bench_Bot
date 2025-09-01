import React, { useState, useEffect } from 'react';
import axios from 'axios';
import LoadingSpinner from '../components/LoadingSpinner';

const Leaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [stats, setStats] = useState({});
  const [sortBy, setSortBy] = useState('f1Score');
  const [loading, setLoading] = useState(true);

  const metrics = [
    { key: 'f1Score', label: 'F1 Score', format: (val) => `${(val * 100).toFixed(1)}%` },
    { key: 'accuracy', label: 'Accuracy', format: (val) => `${(val * 100).toFixed(1)}%` },
    { key: 'precision', label: 'Precision', format: (val) => `${(val * 100).toFixed(1)}%` },
    { key: 'recall', label: 'Recall', format: (val) => `${(val * 100).toFixed(1)}%` },
    { key: 'latency', label: 'Latency', format: (val) => `${val.toFixed(0)}ms` },
    { key: 'throughput', label: 'Throughput', format: (val) => `${val.toFixed(1)} q/s` },
    { key: 'cost', label: 'Cost', format: (val) => `$${val.toFixed(4)}` }
  ];

  useEffect(() => {
    const loadData = async () => {
      await fetchLeaderboard();
      await fetchStats();
    };
    loadData();
  }, [sortBy]);

  const fetchLeaderboard = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/leaderboard?sortBy=${sortBy}&order=desc`);
      setLeaderboard(response.data);
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await axios.get('/api/leaderboard/stats');
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const getRankBadge = (rank) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return `#${rank}`;
  };

  const getConfigurationSummary = (config) => {
    return `${config.chunkingStrategy} | ${config.vectorStore} | ${config.reranker}`;
  };

  return (
    <div className="leaderboard-page">
      <div className="page-header">
        <h1>Legal RAG Leaderboard</h1>
        <p>Compare and rank different RAG configurations based on performance metrics.</p>
      </div>

      {/* Statistics Cards */}
      <div className="stats-section">
        <div className="grid grid-cols-4">
          <div className="stat-card card">
            <div className="stat-number">{stats.totalBenchmarks || 0}</div>
            <div className="stat-label">Total Benchmarks</div>
          </div>
          <div className="stat-card card">
            <div className="stat-number">{stats.completedBenchmarks || 0}</div>
            <div className="stat-label">Completed</div>
          </div>
          <div className="stat-card card">
            <div className="stat-number">{stats.runningBenchmarks || 0}</div>
            <div className="stat-label">Running</div>
          </div>
          <div className="stat-card card">
            <div className="stat-number">
              {stats.avgMetrics ? `${(stats.avgMetrics.f1Score * 100).toFixed(1)}%` : 'N/A'}
            </div>
            <div className="stat-label">Avg F1 Score</div>
          </div>
        </div>
      </div>

      {/* Sort Controls */}
      <div className="controls-section">
        <div className="card">
          <div className="sort-controls">
            <label className="form-label">Sort by:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="form-select sort-select"
            >
              {metrics.map(metric => (
                <option key={metric.key} value={metric.key}>
                  {metric.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Leaderboard Table */}
      <div className="leaderboard-section">
        <div className="card">
          <h2>Rankings</h2>
          {loading ? (
            <LoadingSpinner message="Loading leaderboard data..." />
          ) : leaderboard.length === 0 ? (
            <div className="empty-state">
              <p>No completed benchmarks yet.</p>
              <p>Run some benchmarks to see rankings here!</p>
            </div>
          ) : (
            <div className="leaderboard-table">
              <div className="table-header">
                <div className="header-cell rank-cell">Rank</div>
                <div className="header-cell name-cell">Benchmark</div>
                <div className="header-cell config-cell">Configuration</div>
                <div className="header-cell metric-cell">F1 Score</div>
                <div className="header-cell metric-cell">Accuracy</div>
                <div className="header-cell metric-cell">Latency</div>
                <div className="header-cell metric-cell">Cost</div>
              </div>
              
              {leaderboard.map((item, index) => (
                <div key={item.id} className={`table-row ${index < 3 ? 'top-performer' : ''}`}>
                  <div className="table-cell rank-cell">
                    <span className="rank-badge">{getRankBadge(item.rank)}</span>
                  </div>
                  <div className="table-cell name-cell">
                    <div className="benchmark-name">{item.name}</div>
                    <div className="benchmark-description">{item.description}</div>
                  </div>
                  <div className="table-cell config-cell">
                    <div className="config-summary">
                      {getConfigurationSummary(item.configuration)}
                    </div>
                    <div className="config-details">
                      <span>Embedding: {item.configuration.textEmbedding.model}</span>
                      <span>Top-K: {item.configuration.topK}</span>
                    </div>
                  </div>
                  <div className="table-cell metric-cell">
                    <span className="metric-value primary">
                      {(item.results.f1Score * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="table-cell metric-cell">
                    <span className="metric-value">
                      {(item.results.accuracy * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="table-cell metric-cell">
                    <span className="metric-value">
                      {item.results.latency.toFixed(0)}ms
                    </span>
                  </div>
                  <div className="table-cell metric-cell">
                    <span className="metric-value">
                      ${item.results.cost.toFixed(4)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Detailed Metrics */}
      {leaderboard.length > 0 && (
        <div className="detailed-metrics-section">
          <div className="card">
            <h2>Detailed Performance Metrics</h2>
            <div className="metrics-grid">
              {leaderboard.slice(0, 3).map((item, index) => (
                <div key={item.id} className="metric-card">
                  <div className="metric-header">
                    <span className="rank-badge">{getRankBadge(item.rank)}</span>
                    <h4>{item.name}</h4>
                  </div>
                  <div className="metric-details">
                    {metrics.map(metric => (
                      <div key={metric.key} className="metric-row">
                        <span className="metric-label">{metric.label}:</span>
                        <span className="metric-value">
                          {metric.format(item.results[metric.key])}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Average Performance */}
      {stats.avgMetrics && (
        <div className="average-performance-section">
          <div className="card">
            <h2>Average Performance Across All Benchmarks</h2>
            <div className="avg-metrics-grid">
              {metrics.map(metric => (
                <div key={metric.key} className="avg-metric-item">
                  <div className="avg-metric-label">{metric.label}</div>
                  <div className="avg-metric-value">
                    {metric.format(stats.avgMetrics[metric.key])}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Leaderboard;
