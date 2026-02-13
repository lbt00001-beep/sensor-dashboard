import { useState, useEffect } from 'react';
import { Barometer, LightSensor } from 'expo-sensors';
import * as Location from 'expo-location';
import * as Battery from 'expo-battery';
import * as Brightness from 'expo-brightness';

const UPDATE_INTERVAL = 500;

export function useEnvironmentSensors() {
    // Barometer
    const [baroData, setBaroData] = useState({ pressure: 0, relativeAltitude: 0 });
    const [baroAvailable, setBaroAvailable] = useState(null);
    const [baroActive, setBaroActive] = useState(false);

    // Light Sensor
    const [lightData, setLightData] = useState({ illuminance: 0 });
    const [lightAvailable, setLightAvailable] = useState(null);
    const [lightActive, setLightActive] = useState(false);

    // Battery
    const [batteryData, setBatteryData] = useState({ level: 0, state: 0 });
    const [batteryAvailable, setBatteryAvailable] = useState(null);

    // Brightness
    const [brightnessLevel, setBrightnessLevel] = useState(0);
    const [brightnessAvailable, setBrightnessAvailable] = useState(null);

    // Location / GPS
    const [locationData, setLocationData] = useState(null);
    const [locationAvailable, setLocationAvailable] = useState(null);
    const [locationActive, setLocationActive] = useState(false);

    useEffect(() => {
        let baroSub, lightSub, batterySub, locationSub;

        const setup = async () => {
            // Barometer
            try {
                const isAvail = await Barometer.isAvailableAsync();
                setBaroAvailable(isAvail);
                if (isAvail) {
                    Barometer.setUpdateInterval(UPDATE_INTERVAL);
                    baroSub = Barometer.addListener((data) => {
                        setBaroData(data);
                        setBaroActive(true);
                    });
                }
            } catch (e) {
                setBaroAvailable(false);
            }

            // Light Sensor
            try {
                const isAvail = await LightSensor.isAvailableAsync();
                setLightAvailable(isAvail);
                if (isAvail) {
                    LightSensor.setUpdateInterval(UPDATE_INTERVAL);
                    lightSub = LightSensor.addListener((data) => {
                        setLightData(data);
                        setLightActive(true);
                    });
                }
            } catch (e) {
                setLightAvailable(false);
            }

            // Battery
            try {
                const level = await Battery.getBatteryLevelAsync();
                const state = await Battery.getBatteryStateAsync();
                setBatteryData({ level, state });
                setBatteryAvailable(true);
                batterySub = Battery.addBatteryLevelListener(({ batteryLevel }) => {
                    setBatteryData((prev) => ({ ...prev, level: batteryLevel }));
                });
            } catch (e) {
                setBatteryAvailable(false);
            }

            // Brightness
            try {
                const level = await Brightness.getBrightnessAsync();
                setBrightnessLevel(level);
                setBrightnessAvailable(true);
            } catch (e) {
                setBrightnessAvailable(false);
            }

            // Location / GPS
            try {
                const { status } = await Location.requestForegroundPermissionsAsync();
                if (status === 'granted') {
                    setLocationAvailable(true);
                    locationSub = await Location.watchPositionAsync(
                        {
                            accuracy: Location.Accuracy.High,
                            timeInterval: 2000,
                            distanceInterval: 1,
                        },
                        (loc) => {
                            setLocationData(loc.coords);
                            setLocationActive(true);
                        }
                    );
                } else {
                    setLocationAvailable(false);
                }
            } catch (e) {
                setLocationAvailable(false);
            }
        };

        setup();

        return () => {
            baroSub?.remove();
            lightSub?.remove();
            batterySub?.remove();
            locationSub?.remove();
        };
    }, []);

    const batteryStateLabel = (state) => {
        switch (state) {
            case Battery.BatteryState.CHARGING: return 'Cargando';
            case Battery.BatteryState.FULL: return 'Completa';
            case Battery.BatteryState.UNPLUGGED: return 'Desconectado';
            default: return 'Desconocido';
        }
    };

    return {
        barometer: { data: baroData, available: baroAvailable, active: baroActive },
        lightSensor: { data: lightData, available: lightAvailable, active: lightActive },
        battery: {
            level: batteryData.level,
            stateLabel: batteryStateLabel(batteryData.state),
            available: batteryAvailable,
        },
        brightness: { level: brightnessLevel, available: brightnessAvailable },
        location: { data: locationData, available: locationAvailable, active: locationActive },
    };
}
