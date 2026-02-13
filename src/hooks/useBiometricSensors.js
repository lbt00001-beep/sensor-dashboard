import { useState, useEffect } from 'react';
import * as LocalAuthentication from 'expo-local-authentication';

export function useBiometricSensors() {
    const [hasHardware, setHasHardware] = useState(null);
    const [isEnrolled, setIsEnrolled] = useState(null);
    const [authTypes, setAuthTypes] = useState([]);
    const [securityLevel, setSecurityLevel] = useState(null);

    useEffect(() => {
        const setup = async () => {
            try {
                const hardware = await LocalAuthentication.hasHardwareAsync();
                setHasHardware(hardware);

                const enrolled = await LocalAuthentication.isEnrolledAsync();
                setIsEnrolled(enrolled);

                const types = await LocalAuthentication.supportedAuthenticationTypesAsync();
                setAuthTypes(types);

                const level = await LocalAuthentication.getEnrolledLevelAsync();
                setSecurityLevel(level);
            } catch (e) {
                setHasHardware(false);
            }
        };

        setup();
    }, []);

    const hasFingerprint = authTypes.includes(
        LocalAuthentication.AuthenticationType.FINGERPRINT
    );
    const hasFacialRecognition = authTypes.includes(
        LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION
    );
    const hasIris = authTypes.includes(
        LocalAuthentication.AuthenticationType.IRIS
    );

    const securityLevelLabel = () => {
        switch (securityLevel) {
            case LocalAuthentication.SecurityLevel.NONE: return 'Ninguno';
            case LocalAuthentication.SecurityLevel.SECRET: return 'PIN/Patrón';
            case LocalAuthentication.SecurityLevel.BIOMETRIC_STRONG: return 'Biométrico Fuerte';
            case LocalAuthentication.SecurityLevel.BIOMETRIC_WEAK: return 'Biométrico Débil';
            default: return 'Desconocido';
        }
    };

    return {
        fingerprint: { available: hasFingerprint, enrolled: isEnrolled && hasFingerprint },
        faceRecognition: { available: hasFacialRecognition, enrolled: isEnrolled && hasFacialRecognition },
        iris: { available: hasIris, enrolled: isEnrolled && hasIris },
        hasHardware,
        isEnrolled,
        securityLevel: securityLevelLabel(),
    };
}
