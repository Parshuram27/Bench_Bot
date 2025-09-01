import React from 'react';

const About = () => {
  return (
    <div className="about-page">
      <div className="hero-section">
        <h1 className="hero-title">About Legal RAG Benchmark</h1>
        <p className="hero-subtitle">
          A comprehensive platform for evaluating and comparing Retrieval-Augmented Generation 
          systems in the legal domain.
        </p>
      </div>

      <div className="content-section">
        <div className="card">
          <h2>Our Mission</h2>
          <p>
            Legal RAG Benchmark aims to provide a standardized, comprehensive evaluation 
            framework for RAG systems specifically designed for legal document processing. 
            We help legal tech companies, researchers, and practitioners identify the most 
            effective configurations for their specific use cases.
          </p>
        </div>

        <div className="card">
          <h2>Why Legal RAG Matters</h2>
          <p>
            Legal documents present unique challenges for RAG systems due to their complex 
            structure, specialized terminology, and the critical importance of accuracy. 
            Our benchmark addresses these challenges by:
          </p>
          <ul>
            <li>Testing on real legal datasets and use cases</li>
            <li>Evaluating domain-specific performance metrics</li>
            <li>Considering legal compliance and accuracy requirements</li>
            <li>Providing cost and latency analysis for practical deployment</li>
          </ul>
        </div>

        <div className="grid grid-cols-2">
          <div className="card">
            <h3>🎯 Evaluation Metrics</h3>
            <ul>
              <li><strong>Accuracy:</strong> Correctness of retrieved information</li>
              <li><strong>Precision:</strong> Relevance of retrieved documents</li>
              <li><strong>Recall:</strong> Coverage of relevant information</li>
              <li><strong>F1-Score:</strong> Harmonic mean of precision and recall</li>
              <li><strong>Latency:</strong> Response time performance</li>
              <li><strong>Cost:</strong> Economic efficiency analysis</li>
            </ul>
          </div>

          <div className="card">
            <h3>📚 Legal Datasets</h3>
            <ul>
              <li>Case law and judicial opinions</li>
              <li>Legal statutes and regulations</li>
              <li>Contract templates and agreements</li>
              <li>Legal briefs and memoranda</li>
              <li>Regulatory compliance documents</li>
            </ul>
          </div>
        </div>

        <div className="card">
          <h2>Benchmark Components</h2>
          
          <div className="component-section">
            <h3>1. Document Chunking Strategies</h3>
            <p>
              Different approaches to splitting legal documents while preserving 
              semantic meaning and legal context:
            </p>
            <ul>
              <li><strong>Fixed-size:</strong> Consistent chunk sizes with overlap</li>
              <li><strong>Sentence-based:</strong> Natural language boundaries</li>
              <li><strong>Paragraph-based:</strong> Logical document structure</li>
              <li><strong>Semantic:</strong> Meaning-based segmentation</li>
              <li><strong>Recursive character:</strong> Hierarchical splitting</li>
            </ul>
          </div>

          <div className="component-section">
            <h3>2. Text Embeddings</h3>
            <p>
              Various embedding models optimized for legal text understanding:
            </p>
            <ul>
              <li>General-purpose models (OpenAI, Sentence-BERT)</li>
              <li>Legal-specific fine-tuned models</li>
              <li>Custom model upload capability</li>
              <li>Multilingual legal embeddings</li>
            </ul>
          </div>

          <div className="component-section">
            <h3>3. Vector Stores & Retrieval</h3>
            <p>
              Comprehensive testing of vector database solutions:
            </p>
            <ul>
              <li><strong>FAISS:</strong> Fast similarity search with multiple index types</li>
              <li><strong>SQLite-Vec:</strong> Lightweight SQL-based vector search</li>
              <li><strong>Cloud Solutions:</strong> Weaviate, Pinecone, Milvus</li>
              <li><strong>Search Engines:</strong> Elasticsearch, OpenSearch</li>
              <li><strong>Local Options:</strong> Chroma, LanceDB</li>
            </ul>
          </div>

          <div className="component-section">
            <h3>4. Reranking Systems</h3>
            <p>
              Advanced reranking to improve retrieval quality:
            </p>
            <ul>
              <li><strong>Cross-encoders:</strong> Full query-document scoring</li>
              <li><strong>Legal-specific:</strong> Domain-trained rerankers</li>
              <li><strong>Bi-encoders:</strong> Efficient similarity reranking</li>
              <li><strong>Hybrid approaches:</strong> BM25 + embedding combination</li>
            </ul>
          </div>
        </div>

        <div className="card">
          <h2>Getting Started</h2>
          <p>
            Ready to benchmark your legal RAG system? Our platform makes it easy:
          </p>
          <ol>
            <li>Configure your RAG components on the Benchmark page</li>
            <li>Upload custom models if needed</li>
            <li>Run the evaluation on our legal dataset</li>
            <li>View detailed results and compare with others</li>
            <li>Optimize your configuration based on insights</li>
          </ol>
        </div>
      </div>
    </div>
  );
};

export default About;
