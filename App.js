import React from 'react';
import {
  StyleSheet,
  ScrollView,
  View,
  Text,
  StatusBar,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from './src/styles/theme';

import CategoryHeader from './src/components/CategoryHeader';
import SensorCard from './src/components/SensorCard';
import {
  CoordinateDisplay,
  DataRow,
  CompassDisplay,
  ProgressBar,
} from './src/components/DataDisplays';

import { useMotionSensors } from './src/hooks/useMotionSensors';
import { useEnvironmentSensors } from './src/hooks/useEnvironmentSensors';
import { useBiometricSensors } from './src/hooks/useBiometricSensors';
import { useDeviceInfo } from './src/hooks/useDeviceInfo';

export default function App() {
  const motion = useMotionSensors();
  const environment = useEnvironmentSensors();
  const biometric = useBiometricSensors();
  const { device, pedometer } = useDeviceInfo();

  // Count active/available sensors per category
  const motionCount = [motion.accelerometer, motion.gyroscope, motion.magnetometer, motion.gravity]
    .filter((s) => s.available).length;
  const envCount = [environment.barometer, environment.lightSensor, environment.battery, environment.brightness, environment.location]
    .filter((s) => s.available !== false).length + (pedometer.available ? 1 : 0);
  const bioCount = [biometric.fingerprint, biometric.faceRecognition, biometric.iris]
    .filter((s) => s.available).length;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ─── HEADER ─── */}
        <LinearGradient
          colors={['#161B22', COLORS.background]}
          style={styles.headerGradient}
        >
          <View style={styles.header}>
            <View style={styles.headerIcon}>
              <Ionicons name="hardware-chip" size={28} color={COLORS.motion} />
            </View>
            <Text style={styles.headerTitle}>Sensor Dashboard</Text>
            <Text style={styles.headerSubtitle}>
              Cuadro de mandos de sensores del dispositivo
            </Text>
          </View>

          {/* Device Info Bar */}
          <View style={styles.deviceBar}>
            <View style={styles.deviceChip}>
              <Ionicons name="phone-portrait" size={14} color={COLORS.textSecondary} />
              <Text style={styles.deviceChipText}>
                {device.brand} {device.modelName}
              </Text>
            </View>
            <View style={styles.deviceChip}>
              <Ionicons name="logo-android" size={14} color={COLORS.active} />
              <Text style={styles.deviceChipText}>
                {device.osName} {device.osVersion}
              </Text>
            </View>
            <View style={styles.deviceChip}>
              <Ionicons name="server" size={14} color={COLORS.textSecondary} />
              <Text style={styles.deviceChipText}>{device.memoryFormatted} RAM</Text>
            </View>
          </View>
        </LinearGradient>

        {/* ═══════════════════════════════════════════════════════
            SECTION 1: MOVIMIENTO Y ORIENTACIÓN
            ═══════════════════════════════════════════════════════ */}
        <CategoryHeader
          title="Movimiento"
          subtitle="Orientación y aceleración"
          icon="move"
          gradientColors={COLORS.motionGradient}
          accentColor={COLORS.motion}
          sensorCount={motionCount}
        />

        {/* Acelerómetro */}
        <SensorCard
          name="Acelerómetro"
          icon="speedometer"
          description="Aceleración lineal en 3 ejes"
          available={motion.accelerometer.available}
          active={motion.accelerometer.active}
          accentColor={COLORS.motion}
          glowColor={COLORS.motionGlow}
          borderColor={COLORS.motionBorder}
        >
          <CoordinateDisplay
            x={motion.accelerometer.data.x}
            y={motion.accelerometer.data.y}
            z={motion.accelerometer.data.z}
            unit="m/s²"
            accentColor={COLORS.motion}
          />
          <DataRow
            label="Magnitud total"
            value={Math.sqrt(
              motion.accelerometer.data.x ** 2 +
              motion.accelerometer.data.y ** 2 +
              motion.accelerometer.data.z ** 2
            ).toFixed(2)}
            unit="m/s²"
            accentColor={COLORS.motion}
          />
        </SensorCard>

        {/* Giroscopio */}
        <SensorCard
          name="Giroscopio"
          icon="sync"
          description="Velocidad de rotación angular"
          available={motion.gyroscope.available}
          active={motion.gyroscope.active}
          accentColor={COLORS.motion}
          glowColor={COLORS.motionGlow}
          borderColor={COLORS.motionBorder}
        >
          <CoordinateDisplay
            x={motion.gyroscope.data.x}
            y={motion.gyroscope.data.y}
            z={motion.gyroscope.data.z}
            unit="rad/s"
            accentColor={COLORS.motion}
          />
        </SensorCard>

        {/* Magnetómetro / Brújula */}
        <SensorCard
          name="Magnetómetro"
          icon="compass"
          description="Campo magnético y brújula"
          available={motion.magnetometer.available}
          active={motion.magnetometer.active}
          accentColor={COLORS.motion}
          glowColor={COLORS.motionGlow}
          borderColor={COLORS.motionBorder}
        >
          <CompassDisplay heading={motion.magnetometer.heading} accentColor={COLORS.motion} />
          <View style={{ marginTop: 8 }}>
            <CoordinateDisplay
              x={motion.magnetometer.data.x}
              y={motion.magnetometer.data.y}
              z={motion.magnetometer.data.z}
              unit="μT"
              accentColor={COLORS.motion}
            />
          </View>
        </SensorCard>

        {/* Sensor de Gravedad */}
        <SensorCard
          name="Gravedad"
          icon="arrow-down-circle"
          description="Vector de gravedad derivado"
          available={motion.gravity.available}
          active={motion.gravity.active}
          accentColor={COLORS.motion}
          glowColor={COLORS.motionGlow}
          borderColor={COLORS.motionBorder}
        >
          <CoordinateDisplay
            x={motion.gravity.data.x}
            y={motion.gravity.data.y}
            z={motion.gravity.data.z}
            unit="m/s²"
            accentColor={COLORS.motion}
          />
        </SensorCard>

        {/* ═══════════════════════════════════════════════════════
            SECTION 2: ENTORNO Y POSICIÓN
            ═══════════════════════════════════════════════════════ */}
        <CategoryHeader
          title="Entorno"
          subtitle="Sensores ambientales y posición"
          icon="earth"
          gradientColors={COLORS.environmentGradient}
          accentColor={COLORS.environment}
          sensorCount={envCount}
        />

        {/* Barómetro */}
        <SensorCard
          name="Barómetro"
          icon="cloud"
          description="Presión atmosférica y altitud"
          available={environment.barometer.available}
          active={environment.barometer.active}
          accentColor={COLORS.environment}
          glowColor={COLORS.environmentGlow}
          borderColor={COLORS.environmentBorder}
        >
          <DataRow
            label="Presión"
            value={environment.barometer.data.pressure?.toFixed(1)}
            unit="hPa"
            accentColor={COLORS.environment}
          />
          <DataRow
            label="Altitud relativa"
            value={environment.barometer.data.relativeAltitude?.toFixed(1) ?? '—'}
            unit="m"
            accentColor={COLORS.environment}
          />
        </SensorCard>

        {/* Sensor de Luz */}
        <SensorCard
          name="Luz Ambiental"
          icon="sunny"
          description="Iluminación del entorno"
          available={environment.lightSensor.available}
          active={environment.lightSensor.active}
          accentColor={COLORS.environment}
          glowColor={COLORS.environmentGlow}
          borderColor={COLORS.environmentBorder}
        >
          <DataRow
            label="Iluminancia"
            value={environment.lightSensor.data.illuminance?.toFixed(0)}
            unit="lux"
            accentColor={COLORS.environment}
          />
        </SensorCard>

        {/* Batería */}
        <SensorCard
          name="Batería"
          icon="battery-half"
          description="Nivel y estado de carga"
          available={environment.battery.available}
          active={true}
          accentColor={COLORS.environment}
          glowColor={COLORS.environmentGlow}
          borderColor={COLORS.environmentBorder}
        >
          <ProgressBar
            value={environment.battery.level * 100}
            maxValue={100}
            accentColor={
              environment.battery.level > 0.5
                ? COLORS.active
                : environment.battery.level > 0.2
                  ? COLORS.warning
                  : COLORS.inactive
            }
            label="Nivel"
          />
          <DataRow
            label="Estado"
            value={environment.battery.stateLabel}
            accentColor={COLORS.environment}
          />
        </SensorCard>

        {/* Brillo de pantalla */}
        <SensorCard
          name="Brillo de Pantalla"
          icon="contrast"
          description="Nivel actual de brillo"
          available={environment.brightness.available}
          active={environment.brightness.available}
          accentColor={COLORS.environment}
          glowColor={COLORS.environmentGlow}
          borderColor={COLORS.environmentBorder}
        >
          <ProgressBar
            value={environment.brightness.level * 100}
            maxValue={100}
            accentColor={COLORS.environment}
            label="Brillo"
          />
        </SensorCard>

        {/* GPS / Ubicación */}
        <SensorCard
          name="GPS / GNSS"
          icon="navigate"
          description="Posición geográfica por satélite"
          available={environment.location.available}
          active={environment.location.active}
          accentColor={COLORS.environment}
          glowColor={COLORS.environmentGlow}
          borderColor={COLORS.environmentBorder}
        >
          {environment.location.data && (
            <>
              <DataRow
                label="Latitud"
                value={environment.location.data.latitude?.toFixed(6)}
                unit="°"
                accentColor={COLORS.environment}
              />
              <DataRow
                label="Longitud"
                value={environment.location.data.longitude?.toFixed(6)}
                unit="°"
                accentColor={COLORS.environment}
              />
              <DataRow
                label="Altitud"
                value={environment.location.data.altitude?.toFixed(1)}
                unit="m"
                accentColor={COLORS.environment}
              />
              <DataRow
                label="Velocidad"
                value={((environment.location.data.speed || 0) * 3.6).toFixed(1)}
                unit="km/h"
                accentColor={COLORS.environment}
              />
              <DataRow
                label="Precisión"
                value={environment.location.data.accuracy?.toFixed(0)}
                unit="m"
                accentColor={COLORS.environment}
              />
            </>
          )}
        </SensorCard>

        {/* Podómetro */}
        <SensorCard
          name="Podómetro"
          icon="footsteps"
          description="Contador de pasos hoy"
          available={pedometer.available}
          active={pedometer.active}
          accentColor={COLORS.environment}
          glowColor={COLORS.environmentGlow}
          borderColor={COLORS.environmentBorder}
        >
          <DataRow
            label="Pasos hoy"
            value={pedometer.steps.toLocaleString()}
            accentColor={COLORS.environment}
          />
        </SensorCard>

        {/* ═══════════════════════════════════════════════════════
            SECTION 3: BIOMÉTRICOS
            ═══════════════════════════════════════════════════════ */}
        <CategoryHeader
          title="Biométricos"
          subtitle="Autenticación y seguridad"
          icon="finger-print"
          gradientColors={COLORS.biometricGradient}
          accentColor={COLORS.biometric}
          sensorCount={bioCount}
        />

        {/* Huella Dactilar */}
        <SensorCard
          name="Huella Dactilar"
          icon="finger-print"
          description="Desbloqueo y pagos biométricos"
          available={biometric.fingerprint.available}
          active={biometric.fingerprint.enrolled}
          accentColor={COLORS.biometric}
          glowColor={COLORS.biometricGlow}
          borderColor={COLORS.biometricBorder}
        >
          <DataRow
            label="Hardware"
            value={biometric.fingerprint.available ? 'Detectado' : 'No detectado'}
            accentColor={COLORS.biometric}
          />
          <DataRow
            label="Registrada"
            value={biometric.fingerprint.enrolled ? 'Sí' : 'No'}
            accentColor={COLORS.biometric}
          />
        </SensorCard>

        {/* Reconocimiento Facial */}
        <SensorCard
          name="Reconocimiento Facial"
          icon="scan"
          description="Mapa 3D del rostro"
          available={biometric.faceRecognition.available}
          active={biometric.faceRecognition.enrolled}
          accentColor={COLORS.biometric}
          glowColor={COLORS.biometricGlow}
          borderColor={COLORS.biometricBorder}
        >
          <DataRow
            label="Hardware"
            value={biometric.faceRecognition.available ? 'Detectado' : 'No detectado'}
            accentColor={COLORS.biometric}
          />
          <DataRow
            label="Configurado"
            value={biometric.faceRecognition.enrolled ? 'Sí' : 'No'}
            accentColor={COLORS.biometric}
          />
        </SensorCard>

        {/* Iris */}
        <SensorCard
          name="Escáner de Iris"
          icon="eye"
          description="Reconocimiento por iris"
          available={biometric.iris.available}
          active={biometric.iris.enrolled}
          accentColor={COLORS.biometric}
          glowColor={COLORS.biometricGlow}
          borderColor={COLORS.biometricBorder}
        >
          <DataRow
            label="Hardware"
            value={biometric.iris.available ? 'Detectado' : 'No detectado'}
            accentColor={COLORS.biometric}
          />
        </SensorCard>

        {/* Nivel de Seguridad */}
        <SensorCard
          name="Nivel de Seguridad"
          icon="shield-checkmark"
          description="Nivel de seguridad biométrica"
          available={biometric.hasHardware}
          active={biometric.isEnrolled}
          accentColor={COLORS.biometric}
          glowColor={COLORS.biometricGlow}
          borderColor={COLORS.biometricBorder}
        >
          <DataRow
            label="Nivel"
            value={biometric.securityLevel}
            accentColor={COLORS.biometric}
          />
          <DataRow
            label="Registros biométricos"
            value={biometric.isEnrolled ? 'Configurados' : 'Sin configurar'}
            accentColor={COLORS.biometric}
          />
        </SensorCard>

        {/* ═══════════════════════════════════════════════════════
            SECTION 4: INFORMACIÓN DEL DISPOSITIVO
            ═══════════════════════════════════════════════════════ */}
        <CategoryHeader
          title="Dispositivo"
          subtitle="Hardware e información avanzada"
          icon="settings"
          gradientColors={COLORS.advancedGradient}
          accentColor={COLORS.advanced}
          sensorCount="i"
        />

        <SensorCard
          name="Info del Dispositivo"
          icon="information-circle"
          description="Datos del hardware"
          available={true}
          active={true}
          accentColor={COLORS.advanced}
          glowColor={COLORS.advancedGlow}
          borderColor={COLORS.advancedBorder}
        >
          <DataRow label="Marca" value={device.brand} accentColor={COLORS.advanced} />
          <DataRow label="Modelo" value={device.modelName} accentColor={COLORS.advanced} />
          <DataRow label="Nombre" value={device.deviceName} accentColor={COLORS.advanced} />
          <DataRow label="Tipo" value={device.typeLabel} accentColor={COLORS.advanced} />
          <DataRow label="Fabricante" value={device.manufacturer} accentColor={COLORS.advanced} />
          <DataRow label="S.O." value={`${device.osName} ${device.osVersion}`} accentColor={COLORS.advanced} />
          <DataRow label="RAM Total" value={device.memoryFormatted} accentColor={COLORS.advanced} />
          <DataRow
            label="Dispositivo físico"
            value={device.isDevice ? 'Sí' : 'No (emulador)'}
            accentColor={COLORS.advanced}
          />
        </SensorCard>

        {/* Footer */}
        <View style={styles.footer}>
          <Ionicons name="hardware-chip-outline" size={16} color={COLORS.textMuted} />
          <Text style={styles.footerText}>Sensor Dashboard v1.0</Text>
          <Text style={styles.footerSubtext}>
            Todos los datos se procesan localmente
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  headerGradient: {
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 10 : 60,
    paddingBottom: SPACING.lg,
  },
  header: {
    alignItems: 'center',
    paddingHorizontal: SPACING.xxl,
    marginBottom: SPACING.lg,
  },
  headerIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(88, 166, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: 'rgba(88, 166, 255, 0.2)',
  },
  headerTitle: {
    fontSize: FONT_SIZES.xxxl,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
    textAlign: 'center',
  },
  deviceBar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.lg,
  },
  deviceChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.surfaceLight,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  deviceChipText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: SPACING.xxxl,
    gap: SPACING.xs,
  },
  footerText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  footerSubtext: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textMuted,
  },
});
