/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { db, Student } from '../lib/db';
import { 
  ArrowLeft, 
  Camera, 
  CheckCircle2, 
  XCircle, 
  User,
  CameraOff,
  RefreshCw
} from 'lucide-react';

export default function MarkAttendance() {
  const navigate = useNavigate();
  const [students, setStudents] = useState<Student[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isCapturing, setIsCapturing] = useState(false);
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const [status, setStatus] = useState<'Present' | 'Absent'>('Present');
  const [isComplete, setIsComplete] = useState(false);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    setStudents(db.getStudents());
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCapturing(true);
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      alert("Could not access camera. Please ensure you've granted permission.");
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      setIsCapturing(false);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        const photo = canvasRef.current.toDataURL('image/jpeg');
        setCapturedPhoto(photo);
        stopCamera();
      }
    }
  };

  const handleNext = () => {
    const currentStudent = students[currentIndex];
    db.addAttendance({
      studentId: currentStudent.id,
      studentName: currentStudent.name,
      date: new Date().toISOString(),
      status,
      photoUrl: capturedPhoto || undefined
    });

    if (currentIndex < students.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setCapturedPhoto(null);
      setStatus('Present');
    } else {
      setIsComplete(true);
    }
  };

  if (isComplete) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 text-center border border-gray-100">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="text-green-600 w-12 h-12" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Attendance Complete!</h2>
          <p className="text-gray-500 mt-2 mb-8">All students have been marked for today.</p>
          <button
            onClick={() => navigate('/dashboard')}
            className="w-full py-3 px-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const currentStudent = students[currentIndex];

  return (
    <div className="min-h-screen bg-bg-main">
      <header className="bg-sidebar-bg border-b border-border-main sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <button 
            onClick={() => { stopCamera(); navigate('/dashboard'); }}
            className="p-2 -ml-2 text-text-sub hover:bg-bg-main rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="font-bold text-text-main">Mark Attendance</h1>
          <div className="w-10" /> {/* Spacer */}
        </div>
      </header>

      <main className="max-w-2xl mx-auto p-4 sm:p-6">
        {/* Progress */}
        <div className="mb-6">
          <div className="flex justify-between items-end mb-2">
            <span className="text-xs font-bold text-text-sub uppercase tracking-widest">Progress</span>
            <span className="text-sm font-bold text-primary">{currentIndex + 1} / {students.length}</span>
          </div>
          <div className="h-2 bg-border-main rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary transition-all duration-500"
              style={{ width: `${((currentIndex + 1) / students.length) * 100}%` }}
            />
          </div>
        </div>

        {currentStudent && (
          <div className="bg-card-bg rounded-3xl border border-border-main shadow-sleek overflow-hidden">
            <div className="p-6 border-b border-border-main bg-bg-main/50">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-card-bg rounded-2xl border border-border-main flex items-center justify-center shadow-sm">
                  <User className="text-text-sub w-8 h-8" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-text-main">{currentStudent.name}</h2>
                  <p className="text-sm text-text-sub font-medium">Roll: {currentStudent.rollNumber}</p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Photo Capture Section */}
              <div className="space-y-3">
                <label className="text-sm font-bold text-text-sub uppercase tracking-widest">Face Capture</label>
                <div className="aspect-video bg-gray-900 rounded-2xl overflow-hidden relative group border-2 border-primary/20">
                  {capturedPhoto ? (
                    <img src={capturedPhoto} alt="Captured" className="w-full h-full object-cover" />
                  ) : isCapturing ? (
                    <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-white/40">
                      <CameraOff className="w-12 h-12 mb-2 opacity-20" />
                      <p className="text-sm">Camera is off</p>
                    </div>
                  )}

                  <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3">
                    {!capturedPhoto && !isCapturing && (
                      <button 
                        onClick={startCamera}
                        className="bg-primary text-white px-6 py-2 rounded-full font-bold shadow-lg flex items-center gap-2 hover:bg-primary/90 transition-all"
                      >
                        <Camera className="w-5 h-5" />
                        Start Camera
                      </button>
                    )}
                    {isCapturing && (
                      <button 
                        onClick={capturePhoto}
                        className="bg-white text-text-main px-6 py-2 rounded-full font-bold shadow-lg flex items-center gap-2 hover:bg-gray-100 transition-all"
                      >
                        <Camera className="w-5 h-5" />
                        Capture
                      </button>
                    )}
                    {capturedPhoto && (
                      <button 
                        onClick={() => { setCapturedPhoto(null); startCamera(); }}
                        className="bg-white/20 backdrop-blur-md text-white px-6 py-2 rounded-full font-bold shadow-lg flex items-center gap-2 hover:bg-white/30 transition-all"
                      >
                        <RefreshCw className="w-5 h-5" />
                        Retake
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Status Selection */}
              <div className="space-y-3">
                <label className="text-sm font-bold text-text-sub uppercase tracking-widest">Status</label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setStatus('Present')}
                    className={`flex items-center justify-center gap-3 p-4 rounded-2xl border-2 transition-all ${
                      status === 'Present' 
                        ? 'border-success-main bg-success-main/10 text-success-main font-bold' 
                        : 'border-border-main bg-bg-main text-text-sub'
                    }`}
                  >
                    <CheckCircle2 className={status === 'Present' ? 'text-success-main' : 'text-text-sub/40'} />
                    Present
                  </button>
                  <button
                    onClick={() => setStatus('Absent')}
                    className={`flex items-center justify-center gap-3 p-4 rounded-2xl border-2 transition-all ${
                      status === 'Absent' 
                        ? 'border-danger-main bg-danger-main/10 text-danger-main font-bold' 
                        : 'border-border-main bg-bg-main text-text-sub'
                    }`}
                  >
                    <XCircle className={status === 'Absent' ? 'text-danger-main' : 'text-text-sub/40'} />
                    Absent
                  </button>
                </div>
              </div>

              <button
                onClick={handleNext}
                className="w-full py-4 px-4 bg-primary text-white font-bold rounded-2xl shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all active:scale-95 mt-4"
              >
                {currentIndex === students.length - 1 ? 'Finish' : 'Next Student'}
              </button>
            </div>
          </div>
        )}

        <canvas ref={canvasRef} className="hidden" />
      </main>
    </div>
  );
}
