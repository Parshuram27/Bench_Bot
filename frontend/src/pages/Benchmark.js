import React, { useState, useEffect } from 'react';
import axios from 'axios';
import LoadingSpinner from '../components/LoadingSpinner';

const Benchmark = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    chunkingStrategy: 'fixed-size',
    chunkSize: 512,
    chunkOverlap: 50,
    textEmbedding: 'text-embedding-ada-002',
    isCustomEmbedding: false,
    customModelFile: null,
    vectorStore: 'faiss',
    indexType: 'flat',
    reranker: 'none',
    rerankerModel: '',
    retrievalStrategy: 'similarity',
    topK: 5
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [, setUploadedModels] = useState([]);
  const [benchmarks, setBenchmarks] = useState([]);

  const chunkingStrategies = [
    { value: 'fixed-size', label: 'Fixed Size Chunking' },
    { value: 'sentence-based', label: 'Sentence-based Splitting' },
    { value: 'paragraph-based', label: 'Paragraph-based Splitting' },
    { value: 'semantic-chunking', label: 'Semantic Chunking' },
    { value: 'recursive-character', label: 'Recursive Character Splitting' }
  ];

  const textEmbeddings = [
    { value: 'text-embedding-ada-002', label: 'OpenAI Ada-002' },
    { value: 'text-embedding-3-small', label: 'OpenAI Embedding-3-Small' },
    { value: 'text-embedding-3-large', label: 'OpenAI Embedding-3-Large' },
    { value: 'sentence-transformers/all-MiniLM-L6-v2', label: 'Sentence-BERT MiniLM' },
    { value: 'sentence-transformers/all-mpnet-base-v2', label: 'Sentence-BERT MPNet' },
    { value: 'BAAI/bge-large-en-v1.5', label: 'BGE Large English' },
    { value: 'custom', label: 'Upload Custom Model' }
  ];

  const vectorStores = [
    { value: 'faiss', label: 'FAISS' },
    { value: 'sqlite-vec', label: 'SQLite-Vec' },
    { value: 'weaviate', label: 'Weaviate' },
    { value: 'pinecone', label: 'Pinecone' },
    { value: 'milvus', label: 'Milvus' },
    { value: 'elasticsearch', label: 'Elasticsearch' },
    { value: 'opensearch', label: 'OpenSearch' },
    { value: 'chroma', label: 'Chroma' },
    { value: 'lancedb', label: 'LanceDB' }
  ];

  const rerankers = [
    { value: 'none', label: 'None (Baseline)' },
    { value: 'cross-encoder-general', label: 'Cross-encoder (General)' },
    { value: 'cross-encoder-legal', label: 'Cross-encoder (Legal Domain)' },
    { value: 'bi-encoder', label: 'Bi-encoder Reranker' },
    { value: 'hybrid-bm25', label: 'Hybrid BM25 + Embedding' }
  ];

  const retrievalStrategies = [
    { value: 'similarity', label: 'Similarity Search' },
    { value: 'mmr', label: 'Maximal Marginal Relevance' },
    { value: 'similarity-score-threshold', label: 'Similarity Score Threshold' }
  ];

  useEffect(() => {
    fetchBenchmarks();
    fetchUploadedModels();
  }, []);

  const fetchBenchmarks = async () => {
    try {
      const response = await axios.get('/api/benchmarks');
      setBenchmarks(response.data);
    } catch (error) {
      console.error('Error fetching benchmarks:', error);
    }
  };

  const fetchUploadedModels = async () => {
    try {
      const response = await axios.get('/api/upload/embedding-models');
      setUploadedModels(response.data);
    } catch (error) {
      console.error('Error fetching uploaded models:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, files } = e.target;
    
    if (type === 'file') {
      setFormData(prev => ({
        ...prev,
        [name]: files[0]
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }

    // Handle custom embedding selection
    if (name === 'textEmbedding') {
      setFormData(prev => ({
        ...prev,
        isCustomEmbedding: value === 'custom'
      }));
    }
  };

  const handleFileUpload = async (file) => {
    const uploadFormData = new FormData();
    uploadFormData.append('model', file);

    try {
      const response = await axios.post('/api/upload/embedding-model', uploadFormData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      
      fetchUploadedModels();
      return response.data.file.filename;
    } catch (error) {
      console.error('Error uploading model:', error);
      throw error;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      let customModelPath = null;
      
      // Upload custom model if selected
      if (formData.isCustomEmbedding && formData.customModelFile) {
        customModelPath = await handleFileUpload(formData.customModelFile);
      }

      const benchmarkData = {
        name: formData.name,
        description: formData.description,
        configuration: {
          chunkingStrategy: formData.chunkingStrategy,
          chunkSize: parseInt(formData.chunkSize),
          chunkOverlap: parseInt(formData.chunkOverlap),
          textEmbedding: {
            model: formData.isCustomEmbedding ? 'custom' : formData.textEmbedding,
            isCustom: formData.isCustomEmbedding,
            customModelPath: customModelPath
          },
          vectorStore: formData.vectorStore,
          indexType: formData.indexType,
          reranker: formData.reranker,
          rerankerModel: formData.rerankerModel,
          retrievalStrategy: formData.retrievalStrategy,
          topK: parseInt(formData.topK)
        }
      };

      const response = await axios.post('/api/benchmarks', benchmarkData);
      
      // Start the benchmark run
      await axios.post(`/api/benchmarks/${response.data._id}/run`);
      
      alert('Benchmark created and started successfully!');
      fetchBenchmarks();
      
      // Reset form
      setFormData({
        name: '',
        description: '',
        chunkingStrategy: 'fixed-size',
        chunkSize: 512,
        chunkOverlap: 50,
        textEmbedding: 'text-embedding-ada-002',
        isCustomEmbedding: false,
        customModelFile: null,
        vectorStore: 'faiss',
        indexType: 'flat',
        reranker: 'none',
        rerankerModel: '',
        retrievalStrategy: 'similarity',
        topK: 5
      });
      
    } catch (error) {
      console.error('Error creating benchmark:', error);
      alert('Error creating benchmark. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStatusBadge = (status) => {
    const statusClasses = {
      pending: 'status-pending',
      running: 'status-running',
      completed: 'status-completed',
      failed: 'status-failed'
    };
    
    return <span className={`status-badge ${statusClasses[status]}`}>{status}</span>;
  };

  return (
    <div className="benchmark-page">
      <div className="page-header">
        <h1>RAG Benchmark Configuration</h1>
        <p>Configure and run comprehensive evaluations of your RAG system components.</p>
      </div>

      <div className="benchmark-form-section">
        <div className="card">
          <h2>Create New Benchmark</h2>
          <form onSubmit={handleSubmit} className="benchmark-form">
            <div className="grid grid-cols-2">
              <div className="form-group">
                <label className="form-label">Benchmark Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="form-control"
                  required
                  placeholder="e.g., Legal Contract Analysis v1"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <input
                  type="text"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="Brief description of this benchmark"
                />
              </div>
            </div>

            <div className="section-divider">
              <h3>1. Document Chunking Strategy</h3>
            </div>

            <div className="grid grid-cols-3">
              <div className="form-group">
                <label className="form-label">Chunking Strategy *</label>
                <select
                  name="chunkingStrategy"
                  value={formData.chunkingStrategy}
                  onChange={handleInputChange}
                  className="form-select"
                  required
                >
                  {chunkingStrategies.map(strategy => (
                    <option key={strategy.value} value={strategy.value}>
                      {strategy.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Chunk Size</label>
                <input
                  type="number"
                  name="chunkSize"
                  value={formData.chunkSize}
                  onChange={handleInputChange}
                  className="form-control"
                  min="100"
                  max="2000"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Chunk Overlap</label>
                <input
                  type="number"
                  name="chunkOverlap"
                  value={formData.chunkOverlap}
                  onChange={handleInputChange}
                  className="form-control"
                  min="0"
                  max="500"
                />
              </div>
            </div>

            <div className="section-divider">
              <h3>2. Text Embeddings</h3>
            </div>

            <div className="grid grid-cols-2">
              <div className="form-group">
                <label className="form-label">Embedding Model *</label>
                <select
                  name="textEmbedding"
                  value={formData.textEmbedding}
                  onChange={handleInputChange}
                  className="form-select"
                  required
                >
                  {textEmbeddings.map(embedding => (
                    <option key={embedding.value} value={embedding.value}>
                      {embedding.label}
                    </option>
                  ))}
                </select>
              </div>

              {formData.isCustomEmbedding && (
                <div className="form-group">
                  <label className="form-label">Upload Custom Model</label>
                  <input
                    type="file"
                    name="customModelFile"
                    onChange={handleInputChange}
                    className="form-control"
                    accept=".bin,.safetensors,.pt,.pth,.onnx,.h5,.pkl"
                  />
                  <small className="form-text">
                    Supported formats: .bin, .safetensors, .pt, .pth, .onnx, .h5, .pkl
                  </small>
                </div>
              )}
            </div>

            <div className="section-divider">
              <h3>3. Vector Store & Retrieval</h3>
            </div>

            <div className="grid grid-cols-3">
              <div className="form-group">
                <label className="form-label">Vector Store *</label>
                <select
                  name="vectorStore"
                  value={formData.vectorStore}
                  onChange={handleInputChange}
                  className="form-select"
                  required
                >
                  {vectorStores.map(store => (
                    <option key={store.value} value={store.value}>
                      {store.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Retrieval Strategy</label>
                <select
                  name="retrievalStrategy"
                  value={formData.retrievalStrategy}
                  onChange={handleInputChange}
                  className="form-select"
                >
                  {retrievalStrategies.map(strategy => (
                    <option key={strategy.value} value={strategy.value}>
                      {strategy.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Top K Results</label>
                <input
                  type="number"
                  name="topK"
                  value={formData.topK}
                  onChange={handleInputChange}
                  className="form-control"
                  min="1"
                  max="20"
                />
              </div>
            </div>

            <div className="section-divider">
              <h3>4. Reranking</h3>
            </div>

            <div className="grid grid-cols-2">
              <div className="form-group">
                <label className="form-label">Reranker *</label>
                <select
                  name="reranker"
                  value={formData.reranker}
                  onChange={handleInputChange}
                  className="form-select"
                  required
                >
                  {rerankers.map(reranker => (
                    <option key={reranker.value} value={reranker.value}>
                      {reranker.label}
                    </option>
                  ))}
                </select>
              </div>

              {formData.reranker !== 'none' && (
                <div className="form-group">
                  <label className="form-label">Reranker Model</label>
                  <input
                    type="text"
                    name="rerankerModel"
                    value={formData.rerankerModel}
                    onChange={handleInputChange}
                    className="form-control"
                    placeholder="e.g., cross-encoder/ms-marco-MiniLM-L-6-v2"
                  />
                </div>
              )}
            </div>

            <div className="form-actions">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="btn-spinner"></span>
                    Creating Benchmark...
                  </>
                ) : (
                  <>
                    🚀 Create & Run Benchmark
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="benchmarks-list-section">
        <div className="card">
          <h2>Recent Benchmarks</h2>
          {benchmarks.length === 0 ? (
            <p>No benchmarks created yet. Create your first benchmark above!</p>
          ) : (
            <div className="benchmarks-list">
              {benchmarks.slice(0, 5).map(benchmark => (
                <div key={benchmark._id} className="benchmark-item">
                  <div className="benchmark-header">
                    <h4>{benchmark.name}</h4>
                    {getStatusBadge(benchmark.status)}
                  </div>
                  <p className="benchmark-description">{benchmark.description}</p>
                  <div className="benchmark-config">
                    <span>Chunking: {benchmark.configuration.chunkingStrategy}</span>
                    <span>Vector Store: {benchmark.configuration.vectorStore}</span>
                    <span>Reranker: {benchmark.configuration.reranker}</span>
                  </div>
                  {benchmark.results && (
                    <div className="benchmark-results">
                      <span>F1: {(benchmark.results.f1Score * 100).toFixed(1)}%</span>
                      <span>Latency: {benchmark.results.latency.toFixed(0)}ms</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Benchmark;
