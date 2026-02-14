# Sensor Dashboard — Documentación del Proyecto

## Descripción
App Android que muestra un dashboard en tiempo real de todos los sensores del dispositivo móvil.
Desarrollada con **Expo React Native (SDK 54)**.

## Estado Actual (14 febrero 2026)
- ✅ **APK generado**: [build 7a3185ab](https://expo.dev/accounts/lbt00001/projects/sensor-dashboard/builds/7a3185ab-d8cc-4fd5-80cb-04573cedd176)
- ✅ **AAB de producción**: [build 8175ff32](https://expo.dev/accounts/lbt00001/projects/sensor-dashboard/builds/8175ff32-7a91-4c7b-bf79-81e064f24e7c) — para subir a Google Play
- ⏳ **Google Play**: Cuenta de desarrollador pendiente de verificación de identidad (1-7 días)
- ✅ **Política de privacidad online**: https://lbt00001-beep.github.io/sensor-dashboard/privacy-policy.html
- ✅ **Textos de la tienda**: `store-listing.md`

## Pendiente para Google Play
Cuando Google verifique la identidad:
1. Entrar en [Google Play Console](https://play.google.com/console)
2. Crear aplicación → Nombre: "Sensor Dashboard"
3. Copiar textos de `store-listing.md` a la ficha
4. Pegar URL de privacidad: `https://lbt00001-beep.github.io/sensor-dashboard/privacy-policy.html`
5. Descargar el AAB del [build 8175ff32](https://expo.dev/accounts/lbt00001/projects/sensor-dashboard/builds/8175ff32-7a91-4c7b-bf79-81e064f24e7c) y subirlo en "Producción → Crear nueva versión"
6. Subir icono 512x512 y feature graphic 1024x500 (pendientes de crear)
7. Completar clasificación de contenido (Everyone / PEGI 3)
8. Enviar a revisión

## Estructura del Proyecto
```
C:\Dev\sensores\                    ← Copia de trabajo (fuera de OneDrive)
├── App.js                          ← Componente principal del dashboard
├── app.json                        ← Configuración Expo (package: com.sensores.dashboard)
├── eas.json                        ← Config builds EAS (preview=APK, production=AAB)
├── store-listing.md                ← Textos para Google Play Store
├── privacy-policy.html             ← Política de privacidad (servida vía GitHub Pages)
├── assets/                         ← Iconos de la app (regenerados, ver nota OneDrive)
├── src/
│   ├── styles/theme.js             ← Tema oscuro premium, colores por categoría
│   ├── hooks/
│   │   ├── useMotionSensors.js     ← Acelerómetro, Giroscopio, Magnetómetro, Gravedad
│   │   ├── useEnvironmentSensors.js← Barómetro, Luz, Batería, Brillo, GPS
│   │   ├── useBiometricSensors.js  ← Huella, Face ID, Iris, nivel de seguridad
│   │   └── useDeviceInfo.js        ← Marca, modelo, OS, RAM, podómetro
│   └── components/
│       ├── CategoryHeader.js       ← Cabecera con gradiente por categoría
│       ├── SensorCard.js           ← Tarjeta de sensor con animación pulse
│       └── DataDisplays.js         ← Coordenadas 3D, brújula, barras de progreso
```

## Repositorios y Cuentas
| Recurso | URL / Dato |
|---------|------------|
| **GitHub** | https://github.com/lbt00001-beep/sensor-dashboard |
| **Expo** | https://expo.dev/accounts/lbt00001/projects/sensor-dashboard |
| **Expo Account** | lbt00001 |
| **GitHub Account** | lbt00001-beep |
| **Package Android** | com.sensores.dashboard |
| **Expo Project ID** | 1f8218c5-8681-4f03-9007-a27f7b77948f |

## Dependencias Principales
- `expo` ~54.0.0
- `expo-sensors` (Acelerómetro, Giroscopio, Magnetómetro, Barómetro, Podómetro)
- `expo-location` (GPS/GNSS)
- `expo-device` (info del dispositivo)
- `expo-battery`
- `expo-brightness`
- `expo-local-authentication` (biométricos)
- `expo-linear-gradient`
- `@expo/vector-icons` (Ionicons)

## Problema Conocido: OneDrive y EAS Build
**IMPORTANTE**: Los archivos del proyecto en OneDrive tienen ACLs NTFS restrictivas que corrompen el archivo tar.gz que EAS sube al servidor de build. El servidor Linux no puede extraerlo y falla con:
```
tar: assets/adaptive-icon.png: Cannot open: Permission denied
tar: src/components: Cannot mkdir: Permission denied
```
**Solución**: El proyecto se copió a `C:\Dev\sensores` (fuera de OneDrive) y los builds se lanzan desde **GitHub** usando "Build from GitHub" en expo.dev.

**NUNCA hacer `eas build` desde la carpeta de OneDrive.**

## Cómo Hacer Cambios y Rebuild
```bash
cd C:\Dev\sensores
# Editar código...
git add -A
git commit -m "Descripción del cambio"
git push
# Luego ir a expo.dev → Build from GitHub
# Perfil "preview" = APK, Perfil "production" = AAB
```

## Cómo Probar en Desarrollo
```bash
cd C:\Dev\sensores
npx expo start
# Escanear QR con Expo Go en el móvil (misma WiFi)
```
