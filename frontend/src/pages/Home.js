import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-icon">⚖️</span>
            <span className="badge-text">Legal AI Excellence</span>
          </div>
          <h1 className="hero-title">
            Legal RAG Benchmark Platform
          </h1>
          <p className="hero-subtitle">
            Comprehensive evaluation and ranking of Retrieval-Augmented Generation systems 
            specifically designed for legal document processing and question answering.
          </p>
          <div className="hero-stats">
            <div className="hero-stat">
              <div className="stat-number">99.2%</div>
              <div className="stat-label">Accuracy</div>
            </div>
            <div className="hero-stat">
              <div className="stat-number">150ms</div>
              <div className="stat-label">Avg Latency</div>
            </div>
            <div className="hero-stat">
              <div className="stat-number">50+</div>
              <div className="stat-label">Benchmarks</div>
            </div>
          </div>
          <div className="hero-actions">
            <Link to="/benchmark" className="btn btn-primary">
              🚀 Start Benchmarking
            </Link>
            <Link to="/leaderboard" className="btn btn-secondary">
              📊 View Leaderboard
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="legal-icons-grid">
            <div className="legal-icon icon-1">📜</div>
            <div className="legal-icon icon-2">⚖️</div>
            <div className="legal-icon icon-3">🏛️</div>
            <div className="legal-icon icon-4">📚</div>
            <div className="legal-icon icon-5">📋</div>
            <div className="legal-icon icon-6">🔍</div>
          </div>
        </div>
      </div>

      <div className="features-section">
        <h2 className="section-title">Key Features</h2>
        <div className="grid grid-cols-3">
          <div className="feature-card card">
            <div className="feature-icon">⚖️</div>
            <h3>Comprehensive Testing</h3>
            <p>
              Test different chunking strategies, embeddings, vector stores, 
              and rerankers to find the optimal configuration for legal RAG systems.
            </p>
          </div>
          
          <div className="feature-card card">
            <div className="feature-icon">📈</div>
            <h3>Performance Metrics</h3>
            <p>
              Detailed evaluation metrics including accuracy, precision, recall, 
              F1-score, latency, and cost analysis for informed decision making.
            </p>
          </div>
          
          <div className="feature-card card">
            <div className="feature-icon">🏛️</div>
            <h3>Leaderboard Rankings</h3>
            <p>
              Compare your RAG configurations against others in the community 
              and discover the best-performing setups for legal applications.
            </p>
          </div>
        </div>
      </div>

      <div className="components-section">
        <h2 className="section-title">Benchmark Components</h2>
        <div className="grid grid-cols-2">
          <div className="component-card card">
            <h3>📋 Document Chunking</h3>
            <ul>
              <li>Fixed-size chunking</li>
              <li>Sentence-based splitting</li>
              <li>Paragraph-based splitting</li>
              <li>Semantic chunking</li>
              <li>Recursive character splitting</li>
            </ul>
          </div>

          <div className="component-card card">
            <h3>🔤 Text Embeddings</h3>
            <ul>
              <li>Pre-configured popular models</li>
              <li>Custom model upload support</li>
              <li>Domain-specific legal embeddings</li>
              <li>Multilingual support</li>
            </ul>
          </div>

          <div className="component-card card">
            <h3>🗂️ Vector Stores</h3>
            <ul>
              <li>FAISS (multiple index types)</li>
              <li>SQLite-Vec</li>
              <li>Weaviate, Pinecone, Milvus</li>
              <li>Elasticsearch, OpenSearch</li>
              <li>Chroma, LanceDB</li>
            </ul>
          </div>

          <div className="component-card card">
            <h3>⚡ Rerankers</h3>
            <ul>
              <li>Cross-encoder rerankers</li>
              <li>Domain-specific models</li>
              <li>Bi-encoder rerankers</li>
              <li>Hybrid BM25 + embedding</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="cta-section">
        <div className="cta-content card">
          <h2>Ready to Benchmark Your Legal RAG System?</h2>
          <p>
            Start evaluating your RAG configurations today and see how they perform 
            against industry standards in legal document processing.
          </p>
          <Link to="/benchmark" className="btn btn-primary">
            Get Started
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
