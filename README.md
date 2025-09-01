# Legal RAG Benchmark Platform

A comprehensive MERN stack application for evaluating and ranking Retrieval-Augmented Generation (RAG) systems specifically designed for legal document processing.

## Features

- **Comprehensive RAG Testing**: Evaluate different chunking strategies, embeddings, vector stores, and rerankers
- **Performance Metrics**: Detailed analysis including accuracy, precision, recall, F1-score, latency, and cost
- **Leaderboard Rankings**: Compare configurations and discover top-performing setups
- **Custom Model Support**: Upload and test your own embedding models
- **Modern UI/UX**: Clean, responsive interface built with React

## Tech Stack

- **Frontend**: React.js with React Router
- **Backend**: Node.js with Express.js
- **Database**: MongoDB with Mongoose
- **File Upload**: Multer for custom model uploads
- **Styling**: Custom CSS with modern design patterns

## Project Structure

```
LegalBot/
├── backend/
│   ├── models/
│   │   └── Benchmark.js          # MongoDB schema for benchmarks
│   ├── routes/
│   │   ├── benchmarks.js         # Benchmark CRUD operations
│   │   ├── leaderboard.js        # Leaderboard and statistics
│   │   └── upload.js             # File upload handling
│   └── server.js                 # Express server setup
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js         # Navigation component
│   │   │   └── Navbar.css        # Navigation styles
│   │   ├── pages/
│   │   │   ├── Home.js           # Landing page
│   │   │   ├── About.js          # About page
│   │   │   ├── Benchmark.js      # Benchmark configuration
│   │   │   └── Leaderboard.js    # Results and rankings
│   │   ├── App.js                # Main app component
│   │   └── App.css               # Global styles
│   └── package.json              # Frontend dependencies
├── .env                          # Environment variables
├── package.json                  # Backend dependencies
└── README.md                     # This file
```

## Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### 1. Clone and Install Dependencies

```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..
```

### 2. Environment Configuration

Create a `.env` file in the root directory:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/legal-rag-benchmark
JWT_SECRET=your_jwt_secret_key_here
```

### 3. Start MongoDB

Make sure MongoDB is running on your system:

```bash
# For macOS with Homebrew
brew services start mongodb-community

# For Ubuntu/Debian
sudo systemctl start mongod

# For Windows
net start MongoDB
```

### 4. Run the Application

#### Development Mode (Recommended)

Run both frontend and backend concurrently:

```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:5000`
- Frontend development server on `http://localhost:3000`

#### Production Mode

```bash
# Build frontend
npm run build

# Start production server
npm start
```

## Benchmark Components

### 1. Document Chunking Strategies

- **Fixed-size**: Consistent chunk sizes with configurable overlap
- **Sentence-based**: Natural language boundary splitting
- **Paragraph-based**: Logical document structure preservation
- **Semantic**: Meaning-based segmentation
- **Recursive character**: Hierarchical splitting approach

### 2. Text Embeddings

#### Pre-configured Models
- OpenAI Ada-002, Embedding-3-Small, Embedding-3-Large
- Sentence-BERT (MiniLM, MPNet)
- BGE Large English
- Custom model upload support

#### Custom Models
Upload your own embedding models in supported formats:
- `.bin`, `.safetensors`, `.pt`, `.pth`, `.onnx`, `.h5`, `.pkl`

### 3. Vector Stores & Retrieval

- **FAISS**: Fast similarity search with multiple index types
- **SQLite-Vec**: Lightweight SQL-based vector search
- **Cloud Solutions**: Weaviate, Pinecone, Milvus
- **Search Engines**: Elasticsearch, OpenSearch
- **Local Options**: Chroma, LanceDB

### 4. Reranking Systems

- **None**: Baseline raw embedding retrieval
- **Cross-encoder (General)**: Full query-document scoring
- **Cross-encoder (Legal)**: Domain-specific legal rerankers
- **Bi-encoder**: Efficient similarity reranking
- **Hybrid BM25**: Combined BM25 + embedding scores

## API Endpoints

### Benchmarks
- `GET /api/benchmarks` - Get all benchmarks
- `POST /api/benchmarks` - Create new benchmark
- `GET /api/benchmarks/:id` - Get specific benchmark
- `PUT /api/benchmarks/:id` - Update benchmark
- `DELETE /api/benchmarks/:id` - Delete benchmark
- `POST /api/benchmarks/:id/run` - Execute benchmark

### Leaderboard
- `GET /api/leaderboard` - Get ranked benchmarks
- `GET /api/leaderboard/stats` - Get statistics

### File Upload
- `POST /api/upload/embedding-model` - Upload custom model
- `GET /api/upload/embedding-models` - List uploaded models
- `DELETE /api/upload/embedding-model/:filename` - Delete model

## Usage Guide

### 1. Creating a Benchmark

1. Navigate to the **Benchmark** page
2. Fill in benchmark name and description
3. Configure components:
   - Select chunking strategy and parameters
   - Choose embedding model or upload custom
   - Select vector store and retrieval settings
   - Configure reranker options
4. Click "Create & Run Benchmark"

### 2. Viewing Results

1. Go to the **Leaderboard** page
2. View rankings sorted by various metrics
3. Compare configurations and performance
4. Analyze detailed metrics for top performers

### 3. Custom Models

1. On the Benchmark page, select "Upload Custom Model" for embeddings
2. Upload your model file (supported formats listed above)
3. The model will be available for future benchmarks

## Performance Metrics

- **Accuracy**: Overall correctness of retrieved information
- **Precision**: Relevance of retrieved documents
- **Recall**: Coverage of relevant information
- **F1-Score**: Harmonic mean of precision and recall
- **Latency**: Average response time in milliseconds
- **Throughput**: Queries processed per second
- **Cost**: Economic efficiency per query

## Development

### Adding New Components

1. **Chunking Strategies**: Update the enum in `Benchmark.js` model and add to frontend dropdown
2. **Embedding Models**: Add to the `textEmbeddings` array in `Benchmark.js`
3. **Vector Stores**: Update enum in model and frontend options
4. **Rerankers**: Add to enum and frontend selection

### Database Schema

The `Benchmark` model includes:
- Basic info (name, description, status)
- Configuration (all component settings)
- Results (performance metrics)
- Timestamps (created/updated)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For issues and questions:
1. Check existing GitHub issues
2. Create a new issue with detailed description
3. Include system info and error logs

---

**Note**: This is a benchmark platform for research and evaluation purposes. Ensure you have proper licensing for any custom models you upload and test.
# Bench_Bot
