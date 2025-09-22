'use client'
import React, { useState, useRef } from 'react';
import Image from 'next/image';

const SkillifyHome = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (file: File) => {
    if (file && (file.type === 'application/pdf' || 
                 file.type === 'application/msword' || 
                 file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document')) {
      if (file.size <= 10 * 1024 * 1024) { // 10MB limit
        setSelectedFile(file);
      } else {
        alert('Ukuran file terlalu besar. Maksimal 10MB.');
      }
    } else {
      alert('Format file tidak didukung. Gunakan PDF atau DOC/DOCX.');
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFileSelect(e.target.files[0]);
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;
    
    setIsUploading(true);
    // Simulasi upload process
    setTimeout(() => {
      setIsUploading(false);
      alert('File berhasil diupload! Proses ekstraksi skill dimulai...');
    }, 2000);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F8F5F3' }}>
      {/* Header */}
      <header className="px-6 py-4" style={{ backgroundColor: '#A33759' }}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <Image 
              src="/logo_skillify.png" 
              alt="Skillify Logo" 
              width={40} 
              height={40}
              className="rounded-lg"
            />
            <span className="text-white text-xl font-semibold">Skillify</span>
          </div>
          <h1 className="text-white text-lg font-medium">
            Automatic Skill Extraction from Course Syllabus
          </h1>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Title Section */}
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold mb-6" style={{ color: '#A33759' }}>
            From Syllabus to Skills
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
            Cukup unggah silabusmu, dan biarkan Skillify menemukan keterampilan yang kamu butuhkan. 
            Dapatkan daftar skill siap pakai yang bisa langsung diunduh atau disesuaikan untuk tujuanmu.
          </p>
        </div>

        {/* Format Info */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-3 bg-white rounded-xl px-6 py-3 shadow-sm border">
            <span className="text-gray-600 font-medium">Format yang didukung:</span>
            <div className="flex items-center space-x-4">
              {/* PDF Icon with Label */}
              <div className="flex flex-col items-center space-y-1">
                <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
                  </svg>
                </div>
                <span className="text-xs text-gray-500 font-medium">PDF</span>
              </div>
              {/* DOC Icon with Label */}
              <div className="flex flex-col items-center space-y-1">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
                  </svg>
                </div>
                <span className="text-xs text-gray-500 font-medium">DOCX</span>
              </div>
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-3">Maks. ukuran: 10 MB</p>
        </div>

        {/* Upload Section */}
        <div className="max-w-2xl mx-auto">
          {!selectedFile ? (
            <div
              className={`border-2 border-dashed rounded-2xl p-16 text-center transition-all duration-300 ${
                isDragging 
                  ? 'border-opacity-60 bg-opacity-5' 
                  : 'border-gray-300 hover:border-opacity-60 hover:bg-opacity-5'
              } bg-white`}
              style={{ 
                borderColor: isDragging ? '#A33759' : undefined,
                backgroundColor: isDragging ? '#A33759' : undefined
              }}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              {/* Upload Icon */}
              <div className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center" 
                   style={{ backgroundColor: '#A33759', opacity: 0.1 }}>
                <svg className="w-10 h-10" style={{ color: '#A33759' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
              
              <h3 className="text-2xl font-semibold text-gray-700 mb-3">
                Drag & drop file silabus di sini
              </h3>
              <p className="text-gray-500 mb-8 text-lg">
                atau klik tombol di bawah untuk memilih file
              </p>
              
              <button
                onClick={() => fileInputRef.current?.click()}
                className="text-white px-10 py-4 rounded-full font-medium hover:opacity-90 transition-all duration-200 text-lg shadow-lg"
                style={{ backgroundColor: '#A33759' }}
              >
                Pilih File Silabus
              </button>
              
              <p className="text-gray-400 mt-6 text-sm">
                atau seret file anda kesini
              </p>
              
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileInputChange}
                className="hidden"
              />
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-8 shadow-sm border">
              {/* Selected File Display */}
              <div className="flex items-center justify-between p-6 rounded-xl" 
                   style={{ backgroundColor: '#F8F5F3' }}>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center" 
                       style={{ backgroundColor: '#A33759', opacity: 0.1 }}>
                    <svg className="w-7 h-7" style={{ color: '#A33759' }} fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-lg">{selectedFile.name}</p>
                    <p className="text-gray-500">{formatFileSize(selectedFile.size)}</p>
                  </div>
                </div>
                <button
                  onClick={removeFile}
                  className="w-10 h-10 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center transition-colors"
                >
                  <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Upload Button */}
              <div className="text-center mt-8">
                <button
                  onClick={handleUpload}
                  disabled={isUploading}
                  className={`px-12 py-4 rounded-full font-semibold text-lg transition-all duration-200 ${
                    isUploading
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'hover:opacity-90 hover:scale-105 shadow-lg'
                  } text-white`}
                  style={{ backgroundColor: isUploading ? undefined : '#A33759' }}
                >
                  {isUploading ? (
                    <div className="flex items-center space-x-3">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Mengekstrak Skills...</span>
                    </div>
                  ) : (
                    'Ekstrak Skills Sekarang'
                  )}
                </button>
              </div>

              {/* Change File Option */}
              <div className="text-center mt-6">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="font-medium hover:underline"
                  style={{ color: '#A33759' }}
                >
                  Ganti file yang lain
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Progress Indicator */}
        {isUploading && (
          <div className="max-w-2xl mx-auto mt-8 bg-white rounded-lg p-6 shadow-sm border">
            <div className="flex items-center justify-between mb-3">
              <span className="font-semibold text-gray-700">Memproses silabus...</span>
              <span className="text-sm text-gray-500">Sedang berlangsung</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="h-3 rounded-full animate-pulse" 
                style={{ backgroundColor: '#A33759', width: '60%' }}
              ></div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="text-center py-8 text-gray-500">
        © 2025 Automatic Skill Extraction
      </footer>
    </div>
  );
};

export default SkillifyHome;