const mongoose = require('mongoose');

const benchmarkSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  configuration: {
    chunkingStrategy: {
      type: String,
      required: true,
      enum: ['fixed-size', 'sentence-based', 'paragraph-based', 'semantic-chunking', 'recursive-character']
    },
    chunkSize: {
      type: Number,
      default: 512
    },
    chunkOverlap: {
      type: Number,
      default: 50
    },
    textEmbedding: {
      model: {
        type: String,
        required: true
      },
      isCustom: {
        type: Boolean,
        default: false
      },
      customModelPath: String
    },
    vectorStore: {
      type: String,
      required: true,
      enum: ['faiss', 'sqlite-vec', 'weaviate', 'pinecone', 'milvus', 'elasticsearch', 'opensearch', 'chroma', 'lancedb']
    },
    indexType: {
      type: String,
      default: 'flat'
    },
    reranker: {
      type: String,
      required: true,
      enum: ['none', 'cross-encoder-general', 'cross-encoder-legal', 'bi-encoder', 'hybrid-bm25']
    },
    rerankerModel: String,
    retrievalStrategy: {
      type: String,
      default: 'similarity',
      enum: ['similarity', 'mmr', 'similarity-score-threshold']
    },
    topK: {
      type: Number,
      default: 5
    }
  },
  results: {
    accuracy: Number,
    precision: Number,
    recall: Number,
    f1Score: Number,
    latency: Number,
    throughput: Number,
    cost: Number
  },
  status: {
    type: String,
    default: 'pending',
    enum: ['pending', 'running', 'completed', 'failed']
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

benchmarkSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Benchmark', benchmarkSchema);
