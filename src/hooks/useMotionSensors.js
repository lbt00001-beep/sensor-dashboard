import { useState, useEffect, useRef } from 'react';
import {
    Accelerometer,
    Gyroscope,
    Magnetometer,
} from 'expo-sensors';

const UPDATE_INTERVAL = 200; // ms

export function useMotionSensors() {
    // Accelerometer
    const [accelData, setAccelData] = useState({ x: 0, y: 0, z: 0 });
    const [accelAvailable, setAccelAvailable] = useState(null);
    const [accelActive, setAccelActive] = useState(false);

    // Gyroscope
    const [gyroData, setGyroData] = useState({ x: 0, y: 0, z: 0 });
    const [gyroAvailable, setGyroAvailable] = useState(null);
    const [gyroActive, setGyroActive] = useState(false);

    // Magnetometer
    const [magData, setMagData] = useState({ x: 0, y: 0, z: 0 });
    const [magAvailable, setMagAvailable] = useState(null);
    const [magActive, setMagActive] = useState(false);
    const [compassHeading, setCompassHeading] = useState(0);

    // Gravity (derived from accelerometer low-pass filter)
    const [gravityData, setGravityData] = useState({ x: 0, y: 0, z: 0 });
    const gravityRef = useRef({ x: 0, y: 0, z: -9.81 });

    useEffect(() => {
        let accelSub, gyroSub, magSub;

        const setup = async () => {
            // Accelerometer
            try {
                const isAvail = await Accelerometer.isAvailableAsync();
                setAccelAvailable(isAvail);
                if (isAvail) {
                    Accelerometer.setUpdateInterval(UPDATE_INTERVAL);
                    accelSub = Accelerometer.addListener((data) => {
                        const scaled = {
                            x: data.x * 9.81,
                            y: data.y * 9.81,
                            z: data.z * 9.81,
                        };
                        setAccelData(scaled);
                        setAccelActive(true);

                        // Low-pass filter for gravity
                        const alpha = 0.8;
                        const g = gravityRef.current;
                        gravityRef.current = {
                            x: alpha * g.x + (1 - alpha) * scaled.x,
                            y: alpha * g.y + (1 - alpha) * scaled.y,
                            z: alpha * g.z + (1 - alpha) * scaled.z,
                        };
                        setGravityData({ ...gravityRef.current });
                    });
                }
            } catch (e) {
                setAccelAvailable(false);
            }

            // Gyroscope
            try {
                const isAvail = await Gyroscope.isAvailableAsync();
                setGyroAvailable(isAvail);
                if (isAvail) {
                    Gyroscope.setUpdateInterval(UPDATE_INTERVAL);
                    gyroSub = Gyroscope.addListener((data) => {
                        setGyroData(data);
                        setGyroActive(true);
                    });
                }
            } catch (e) {
                setGyroAvailable(false);
            }

            // Magnetometer
            try {
                const isAvail = await Magnetometer.isAvailableAsync();
                setMagAvailable(isAvail);
                if (isAvail) {
                    Magnetometer.setUpdateInterval(UPDATE_INTERVAL);
                    magSub = Magnetometer.addListener((data) => {
                        setMagData(data);
                        setMagActive(true);

                        // Calculate compass heading
                        let heading = Math.atan2(data.y, data.x) * (180 / Math.PI);
                        if (heading < 0) heading += 360;
                        setCompassHeading(Math.round(heading));
                    });
                }
            } catch (e) {
                setMagAvailable(false);
            }
        };

        setup();

        return () => {
            accelSub?.remove();
            gyroSub?.remove();
            magSub?.remove();
        };
    }, []);

    return {
        accelerometer: { data: accelData, available: accelAvailable, active: accelActive },
        gyroscope: { data: gyroData, available: gyroAvailable, active: gyroActive },
        magnetometer: { data: magData, available: magAvailable, active: magActive, heading: compassHeading },
        gravity: { data: gravityData, available: accelAvailable, active: accelActive },
    };
}
