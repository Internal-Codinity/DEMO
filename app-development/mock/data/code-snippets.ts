"use client"

export type CodeSnippet = {
  id: string
  title: string
  description: string
  code: string
  language: string
  author: string // User ID
  tags: string[]
  likes: number
  comments: number
  createdAt: string
  updatedAt: string
  isPublic: boolean
  sourceUrl?: string
  relatedSnippets?: string[] // IDs of related snippets
}

export const mockCodeSnippets: CodeSnippet[] = [
  {
    id: "cs1",
    title: "React Custom Hook: useLocalStorage",
    description: "A custom React hook to easily use localStorage with state management",
    code: `import { useState, useEffect } from 'react';

function useLocalStorage(key, initialValue) {
  // Get stored value from localStorage or use initialValue
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  // Update localStorage when state changes
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error(error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}

export default useLocalStorage;

// Usage example:
// const [name, setName] = useLocalStorage('name', 'John');`,
    language: "javascript",
    author: "u1", // Sarah Johnson
    tags: ["React", "Hooks", "localStorage", "Frontend"],
    likes: 342,
    comments: 28,
    createdAt: "2023-04-15",
    updatedAt: "2023-04-15",
    isPublic: true,
    sourceUrl: "https://github.com/sarahcodes/react-hooks/blob/main/useLocalStorage.js",
  },
  {
    id: "cs2",
    title: "Express.js Error Handling Middleware",
    description: "A robust error handling middleware for Express.js applications",
    code: `// errorHandler.js
const { ValidationError } = require('joi');
const { JsonWebTokenError } = require('jsonwebtoken');

// Custom error classes
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

// Error handling middleware
const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;
  
  // Log error for debugging
  console.error('Error:', err);

  // Handle validation errors
  if (err instanceof ValidationError) {
    error.message = err.details.map(detail => detail.message).join(', ');
    error.statusCode = 400;
  }
  
  // Handle JWT errors
  if (err instanceof JsonWebTokenError) {
    error.message = 'Invalid token. Please log in again.';
    error.statusCode = 401;
  }
  
  // Handle MongoDB duplicate key error
  if (err.code === 11000) {
    error.message = 'Duplicate field value entered';
    error.statusCode = 400;
  }
  
  // Send response
  res.status(error.statusCode || 500).json({
    success: false,
    error: error.message || 'Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

module.exports = {
  AppError,
  errorHandler
};

// Usage in your app.js
// app.use(errorHandler);`,
    language: "javascript",
    author: "u2", // David Chen
    tags: ["Node.js", "Express", "Error Handling", "Backend"],
    likes: 278,
    comments: 35,
    createdAt: "2023-03-20",
    updatedAt: "2023-03-25",
    isPublic: true,
    sourceUrl: "https://github.com/davidchen/express-patterns/blob/main/errorHandler.js",
  },
  {
    id: "cs3",
    title: "AWS S3 File Upload Utility",
    description: "A utility function to upload files to AWS S3 with progress tracking",
    code: `// s3Upload.js
const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');
const { Upload } = require('@aws-sdk/lib-storage');
const fs = require('fs');

/**
 * Upload a file to AWS S3
 * @param {string} filePath - Path to the file to upload
 * @param {string} bucketName - S3 bucket name
 * @param {string} key - S3 object key (file path in bucket)
 * @param {function} onProgress - Progress callback function
 * @returns {Promise<string>} - URL of the uploaded file
 */
async function uploadToS3(filePath, bucketName, key, onProgress = () => {}) {
  try {
    // Create S3 client
    const s3Client = new S3Client({
      region: process.env.AWS_REGION || 'us-east-1',
    });

    // Create file stream
    const fileStream = fs.createReadStream(filePath);
    const fileSize = fs.statSync(filePath).size;

    // Configure upload parameters
    const uploadParams = {
      Bucket: bucketName,
      Key: key,
      Body: fileStream,
      ContentType: getContentType(filePath),
    };

    // Create multipart upload
    const upload = new Upload({
      client: s3Client,
      params: uploadParams,
    });

    // Track upload progress
    upload.on('httpUploadProgress', (progress) => {
      const percentage = Math.round((progress.loaded / fileSize) * 100);
      onProgress(percentage);
    });

    // Complete upload
    await upload.done();

    // Return the URL of the uploaded file
    return \`https://\${bucketName}.s3.\${process.env.AWS_REGION || 'us-east-1'}.amazonaws.com/\${key}\`;
  } catch (error) {
    console.error('Error uploading file to S3:', error);
    throw error;
  }
}

// Helper function to determine content type
function getContentType(filePath) {
  const extension = filePath.split('.').pop().toLowerCase();
  const contentTypes = {
    png: 'image/png',
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    gif: 'image/gif',
    pdf: 'application/pdf',
    doc: 'application/msword',
    docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    xls: 'application/vnd.ms-excel',
    xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    zip: 'application/zip',
    // Add more as needed
  };
  
  return contentTypes[extension] || 'application/octet-stream';
}

module.exports = { uploadToS3 };

// Usage example:
// const { uploadToS3 } = require('./s3Upload');
// 
// async function uploadFile() {
//   try {
//     const url = await uploadToS3(
//       './path/to/file.jpg',
//       'my-bucket',
//       'uploads/file.jpg',
//       (progress) => console.log(\`Upload progress: \${progress}%\`)
//     );
//     console.log('File uploaded successfully:', url);
//   } catch (error) {
//     console.error('Upload failed:', error);
//   }
// }`,
    language: "javascript",
    author: "u3", // Maya Patel
    tags: ["AWS", "S3", "File Upload", "Node.js", "Cloud"],
    likes: 412,
    comments: 47,
    createdAt: "2023-02-10",
    updatedAt: "2023-02-15",
    isPublic: true,
    sourceUrl: "https://github.com/mayapatel/aws-utils/blob/main/s3Upload.js",
  },
  {
    id: "cs4",
    title: "TensorFlow.js Image Classification",
    description: "A simple image classification example using TensorFlow.js and MobileNet",
    code: `// imageClassifier.js
import * as tf from '@tensorflow/tfjs';
import * as mobilenet from '@tensorflow-models/mobilenet';

/**
 * Image classifier using MobileNet
 */
class ImageClassifier {
  constructor() {
    this.model = null;
    this.isModelLoading = false;
  }

  /**
   * Load the MobileNet model
   * @returns {Promise<void>}
   */
  async loadModel() {
    if (this.model) return;
    
    try {
      this.isModelLoading = true;
      console.log('Loading MobileNet model...');
      this.model = await mobilenet.load({
        version: 2,
        alpha: 1.0
      });
      console.log('Model loaded successfully');
    } catch (error) {
      console.error('Error loading model:', error);
      throw error;
    } finally {
      this.isModelLoading = false;
    }
  }

  /**
   * Classify an image
   * @param {HTMLImageElement|HTMLCanvasElement|HTMLVideoElement|ImageData} image - The image to classify
   * @param {number} topK - Number of top predictions to return
   * @returns {Promise<Array>} - Array of predictions
   */
  async classifyImage(image, topK = 5) {
    if (!this.model) {
      await this.loadModel();
    }

    try {
      // Run inference
      const predictions = await this.model.classify(image, topK);
      return predictions;
    } catch (error) {
      console.error('Error classifying image:', error);
      throw error;
    }
  }

  /**
   * Classify an image from a URL
   * @param {string} imageUrl - URL of the image to classify
   * @param {number} topK - Number of top predictions to return
   * @returns {Promise<Array>} - Array of predictions
   */
  async classifyFromUrl(imageUrl, topK = 5) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = async () => {
        try {
          const predictions = await this.classifyImage(img, topK);
          resolve(predictions);
        } catch (error) {
          reject(error);
        }
      };
      img.onerror = (error) => {
        reject(new Error('Failed to load image: ' + error));
      };
      img.src = imageUrl;
    });
  }
}

export default ImageClassifier;

// Usage example:
// 
// import ImageClassifier from './imageClassifier';
// 
// async function classifyImageExample() {
//   const classifier = new ImageClassifier();
//   
//   try {
//     // Option 1: Classify from URL
//     const predictions = await classifier.classifyFromUrl('https://example.com/image.jpg');
//     console.log('Predictions:', predictions);
//     
//     // Option 2: Classify from HTML element
//     const imageElement = document.getElementById('myImage');
//     const predictions2 = await classifier.classifyImage(imageElement);
//     console.log('Predictions:', predictions2);
//   } catch (error) {
//     console.error('Classification failed:', error);
//   }
// }`,
    language: "javascript",
    author: "u5", // Emma Wilson
    tags: ["TensorFlow.js", "Machine Learning", "Image Classification", "AI", "Frontend"],
    likes: 523,
    comments: 62,
    createdAt: "2023-01-25",
    updatedAt: "2023-01-30",
    isPublic: true,
    sourceUrl: "https://github.com/emmawilson/tfjs-examples/blob/main/imageClassifier.js",
  },
]
