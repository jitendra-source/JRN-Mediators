import React, { useRef, useEffect, useState, useCallback } from 'react';
import { type GeoLocation } from '../types';
import { CloseIcon, ShutterIcon } from './Icons';

interface CameraViewProps {
  onCapture: (imageSrc: string, location: GeoLocation) => void;
  onClose: () => void;
}

export const CameraView: React.FC<CameraViewProps> = ({ onCapture, onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);

  useEffect(() => {
    let mediaStream: MediaStream;
    const startCamera = async () => {
      try {
        mediaStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' },
          audio: false,
        });
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
        setStream(mediaStream);
      } catch (err) {
        console.error("Error accessing camera:", err);
        setError("Could not access the camera. Please check permissions.");
      }
    };

    startCamera();

    return () => {
      if (mediaStream) {
        mediaStream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const handleCapture = useCallback(() => {
    if (isCapturing) return;

    setIsCapturing(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const location = { lat: latitude, lng: longitude };

        const video = videoRef.current;
        const canvas = canvasRef.current;
        if (video && canvas) {
          const context = canvas.getContext('2d');
          if (context) {
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
            const imageSrc = canvas.toDataURL('image/jpeg');
            onCapture(imageSrc, location);
          }
        }
        setIsCapturing(false);
      },
      (err) => {
        console.error("Error getting location:", err);
        setError("Could not get location. Please enable location services.");
        setIsCapturing(false);
      },
      { enableHighAccuracy: true }
    );
  }, [onCapture, isCapturing]);

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center">
      <video ref={videoRef} autoPlay playsInline className="absolute top-0 left-0 w-full h-full object-cover" />
      <canvas ref={canvasRef} className="hidden" />

      {error && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-red-500/80 text-white p-3 rounded-lg shadow-lg z-10">
          {error}
        </div>
      )}

      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white bg-black/50 rounded-full p-2 hover:bg-black/75 transition-colors"
        aria-label="Close camera"
      >
        <CloseIcon className="w-8 h-8" />
      </button>

      <div className="absolute bottom-0 left-0 w-full p-6 flex justify-center">
        <button
          onClick={handleCapture}
          disabled={isCapturing}
          className="w-20 h-20 rounded-full flex items-center justify-center group disabled:opacity-50"
          aria-label="Capture photo"
        >
          <div className={`w-full h-full rounded-full bg-white/30 group-hover:bg-white/50 transition-all p-1 ${isCapturing ? 'animate-pulse' : ''}`}>
             <div className="w-full h-full rounded-full bg-white" />
          </div>
        </button>
      </div>
    </div>
  );
};
