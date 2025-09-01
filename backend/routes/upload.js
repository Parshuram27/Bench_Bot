const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = 'uploads/embeddings';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 100 * 1024 * 1024 // 100MB limit
  },
  fileFilter: (req, file, cb) => {
    // Accept various model file formats
    const allowedTypes = ['.bin', '.safetensors', '.pt', '.pth', '.onnx', '.h5', '.pkl'];
    const fileExt = path.extname(file.originalname).toLowerCase();
    
    if (allowedTypes.includes(fileExt)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Supported formats: .bin, .safetensors, .pt, .pth, .onnx, .h5, .pkl'));
    }
  }
});

// Upload custom embedding model
router.post('/embedding-model', upload.single('model'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const fileInfo = {
      filename: req.file.filename,
      originalName: req.file.originalname,
      path: req.file.path,
      size: req.file.size,
      uploadedAt: new Date()
    };

    res.json({
      message: 'Model uploaded successfully',
      file: fileInfo
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get list of uploaded models
router.get('/embedding-models', (req, res) => {
  try {
    const uploadDir = 'uploads/embeddings';
    if (!fs.existsSync(uploadDir)) {
      return res.json([]);
    }

    const files = fs.readdirSync(uploadDir).map(filename => {
      const filePath = path.join(uploadDir, filename);
      const stats = fs.statSync(filePath);
      
      return {
        filename,
        path: filePath,
        size: stats.size,
        uploadedAt: stats.mtime
      };
    });

    res.json(files);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete uploaded model
router.delete('/embedding-model/:filename', (req, res) => {
  try {
    const filename = req.params.filename;
    const filePath = path.join('uploads/embeddings', filename);

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      res.json({ message: 'Model deleted successfully' });
    } else {
      res.status(404).json({ message: 'Model not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
