'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function QiblaPage() {
    const [qiblaAngle, setQiblaAngle] = useState<number | null>(null);
    const [heading, setHeading] = useState<number | null>(null);
    const [error, setError] = useState<string>('');
    const [locationName, setLocationName] = useState('Kota Bharu, Kelantan (Default)');
    const [needsPermission, setNeedsPermission] = useState(false);

    const kaabaLat = 21.4225;
    const kaabaLon = 39.8262;

    const calculateQibla = (lat: number, lon: number) => {
        const lat1 = lat * (Math.PI / 180);
        const lon1 = lon * (Math.PI / 180);
        const lat2 = kaabaLat * (Math.PI / 180);
        const lon2 = kaabaLon * (Math.PI / 180);

        const y = Math.sin(lon2 - lon1);
        const x = Math.cos(lat1) * Math.tan(lat2) - Math.sin(lat1) * Math.cos(lon2 - lon1);

        let angle = Math.atan2(y, x) * (180 / Math.PI);
        angle = (angle + 360) % 360;
        setQiblaAngle(Math.round(angle));
    };

    useEffect(() => {
        // Default location: Kota Bharu
        calculateQibla(6.1333, 102.2417);

        // Check if iOS 13+ device orientation permission is needed
        if (typeof (DeviceOrientationEvent as any) !== 'undefined' && typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
            setNeedsPermission(true);
        } else {
            startCompass();
        }

        return () => {
            if (typeof window !== 'undefined') {
                (window as any).removeEventListener('deviceorientationabsolute', handleOrientation);
                (window as any).removeEventListener('deviceorientation', handleOrientation);
            }
        };
    }, []);

    const startCompass = () => {
        if (typeof window !== 'undefined') {
            if ('ondeviceorientationabsolute' in window) {
                (window as any).addEventListener('deviceorientationabsolute', handleOrientation);
            } else if ('ondeviceorientation' in window) {
                (window as any).addEventListener('deviceorientation', handleOrientation);
            } else {
                setError('Device orientation is not supported on this device.');
            }
        }
    };

    const requestAccess = () => {
        if (typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
            (DeviceOrientationEvent as any).requestPermission()
                .then((permissionState: string) => {
                    if (permissionState === 'granted') {
                        setNeedsPermission(false);
                        startCompass();
                    } else {
                        setError('Compass permission was denied.');
                    }
                })
                .catch(console.error);
        }
    };

    const handleOrientation = (event: any) => {
        let compassHeading = event.webkitCompassHeading || Math.abs(event.alpha - 360);
        if (compassHeading) {
            setHeading(compassHeading);
        }
    };

    const handleGetLocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    calculateQibla(pos.coords.latitude, pos.coords.longitude);
                    setLocationName('Your Current Location');
                },
                () => {
                    setError('Could not get your location. Using default.');
                }
            );
        } else {
            setError('Geolocation not supported.');
        }
    };

    return (
        <div className="qibla-page">
            <section className="qibla-hero-section text-center py-5 text-white" style={{ backgroundColor: '#9b111e' }}>
                <div className="container">
                    <h1 className="display-4">Qibla Direction</h1>
                    <p className="lead">Find the direction to the Holy Kaaba in Mecca</p>
                </div>
            </section>

            <section className="qibla-content-section py-5">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-md-8">
                            <div className="qibla-card card shadow-lg p-4">
                                <div className="card-body text-center">
                                    <div className="qibla-compass-container mb-4 position-relative d-inline-block" style={{
                                        transform: `rotate(${heading ? -heading : 0}deg)`,
                                        transition: 'transform 0.1s ease-out'
                                    }}>
                                        <img src="/assets/qibla-compass.svg" alt="Qibla Compass" className="qibla-compass-large img-fluid" style={{ maxWidth: '300px' }} />
                                        <div
                                            className="compass-arrow position-absolute"
                                            style={{
                                                top: '50%', left: '50%',
                                                width: '4px', height: '100px',
                                                backgroundColor: '#9b111e',
                                                transformOrigin: 'bottom center',
                                                transform: `translate(-50%, -100%) rotate(${qiblaAngle || 0}deg)`,
                                            }}
                                        ></div>
                                    </div>

                                    <div className="qibla-info mt-4">
                                        <h3>Qibla Direction</h3>
                                        <p className="h4" style={{ color: '#9b111e' }}>{qiblaAngle !== null ? `${qiblaAngle}° from North` : 'Calculating...'}</p>
                                        <p className="text-muted">{locationName}</p>
                                        {heading !== null && (
                                            <p className="small text-success">
                                                <i className="fas fa-satellite-dish me-2"></i>Live Compass Active
                                            </p>
                                        )}
                                        {error && <p className="text-danger small">{error}</p>}
                                    </div>

                                    <div className="qibla-controls mt-4 d-flex justify-content-center gap-3">
                                        <button onClick={handleGetLocation} className="btn text-white" style={{ backgroundColor: '#9b111e', border: 'none' }}>
                                            <i className="fas fa-map-marker-alt me-2"></i> Get My Location
                                        </button>
                                        {needsPermission && (
                                            <button onClick={requestAccess} className="btn btn-outline-dark">
                                                <i className="fas fa-compass me-2"></i> Calibrate Compass
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="row mt-5">
                        <div className="col-md-6 mb-4">
                            <div className="qibla-info-card card h-100 p-4 shadow-sm border-0">
                                <h3>What is Qibla?</h3>
                                <p>The Qibla is the direction that Muslims face during prayer. It points toward the Kaaba, a cubic structure located in the Great Mosque of Mecca, Saudi Arabia.</p>
                                <p>The calculation is based on your current geographical location relative to the location of the Kaaba.</p>
                            </div>
                        </div>
                        <div className="col-md-6 mb-4">
                            <div className="qibla-instructions-card card h-100 p-4 shadow-sm border-0">
                                <h3>How to Use</h3>
                                <ol className="mb-0">
                                    <li>Allow location access for better accuracy</li>
                                    <li>Place your device on a flat surface</li>
                                    <li>The red arrow points towards the Qibla</li>
                                    <li>Stay away from large metal objects</li>
                                </ol>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <style jsx>{`
        .qibla-hero-section {
          background-color: var(--primary-color, #2c3e50) !important;
        }
        .qibla-compass-large {
          filter: drop-shadow(0 5px 15px rgba(0,0,0,0.1));
        }
        .qibla-card {
          border-radius: 20px;
          border: none;
        }
      `}</style>
        </div>
    );
}
