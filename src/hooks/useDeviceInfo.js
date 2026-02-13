import { useState, useEffect } from 'react';
import * as Device from 'expo-device';
import { Pedometer } from 'expo-sensors';

export function useDeviceInfo() {
    const [deviceInfo, setDeviceInfo] = useState({});
    const [pedometerAvailable, setPedometerAvailable] = useState(null);
    const [stepCount, setStepCount] = useState(0);
    const [pedometerActive, setPedometerActive] = useState(false);

    useEffect(() => {
        let pedometerSub;

        const setup = async () => {
            // Device info
            setDeviceInfo({
                brand: Device.brand,
                modelName: Device.modelName,
                deviceName: Device.deviceName,
                osName: Device.osName,
                osVersion: Device.osVersion,
                deviceType: Device.deviceType,
                totalMemory: Device.totalMemory,
                isDevice: Device.isDevice,
                manufacturer: Device.manufacturer,
            });

            // Pedometer
            try {
                const isAvail = await Pedometer.isAvailableAsync();
                setPedometerAvailable(isAvail);
                if (isAvail) {
                    // Get steps from today
                    const end = new Date();
                    const start = new Date();
                    start.setHours(0, 0, 0, 0);
                    try {
                        const result = await Pedometer.getStepCountAsync(start, end);
                        setStepCount(result.steps);
                    } catch (e) {
                        // Step count history might not be available
                    }

                    pedometerSub = Pedometer.watchStepCount((result) => {
                        setStepCount((prev) => prev + result.steps);
                        setPedometerActive(true);
                    });
                }
            } catch (e) {
                setPedometerAvailable(false);
            }
        };

        setup();

        return () => {
            pedometerSub?.remove();
        };
    }, []);

    const deviceTypeLabel = () => {
        switch (deviceInfo.deviceType) {
            case Device.DeviceType.PHONE: return 'Teléfono';
            case Device.DeviceType.TABLET: return 'Tablet';
            case Device.DeviceType.DESKTOP: return 'Escritorio';
            case Device.DeviceType.TV: return 'TV';
            default: return 'Desconocido';
        }
    };

    const formatMemory = (bytes) => {
        if (!bytes) return 'N/A';
        return `${(bytes / (1024 * 1024 * 1024)).toFixed(1)} GB`;
    };

    return {
        device: {
            ...deviceInfo,
            typeLabel: deviceTypeLabel(),
            memoryFormatted: formatMemory(deviceInfo.totalMemory),
        },
        pedometer: {
            available: pedometerAvailable,
            active: pedometerActive,
            steps: stepCount,
        },
    };
}
