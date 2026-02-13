import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../styles/theme';

export default function SensorCard({
    name,
    icon,
    description,
    available,
    active,
    accentColor,
    glowColor,
    borderColor,
    children,
}) {
    const pulseAnim = useRef(new Animated.Value(1)).current;
    const fadeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        // Fade in
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
        }).start();
    }, []);

    useEffect(() => {
        if (active) {
            const pulse = Animated.loop(
                Animated.sequence([
                    Animated.timing(pulseAnim, { toValue: 1.02, duration: 1000, useNativeDriver: true }),
                    Animated.timing(pulseAnim, { toValue: 1, duration: 1000, useNativeDriver: true }),
                ])
            );
            pulse.start();
            return () => pulse.stop();
        }
    }, [active]);

    const statusColor = available === null
        ? COLORS.warning
        : available
            ? (active ? COLORS.active : accentColor)
            : COLORS.inactive;

    const statusText = available === null
        ? 'Comprobando...'
        : available
            ? (active ? 'Activo' : 'Disponible')
            : 'No disponible';

    return (
        <Animated.View
            style={[
                styles.card,
                {
                    backgroundColor: available ? glowColor : COLORS.surface,
                    borderColor: available ? borderColor : COLORS.border,
                    opacity: fadeAnim,
                    transform: [{ scale: active ? pulseAnim : 1 }],
                },
            ]}
        >
            {/* Header */}
            <View style={styles.header}>
                <View style={[styles.iconBox, { backgroundColor: available ? `${accentColor}20` : 'rgba(255,255,255,0.05)' }]}>
                    <Ionicons
                        name={icon}
                        size={22}
                        color={available ? accentColor : COLORS.textMuted}
                    />
                </View>
                <View style={styles.titleContainer}>
                    <Text style={[styles.name, { color: available ? COLORS.text : COLORS.textMuted }]}>
                        {name}
                    </Text>
                    <Text style={styles.description} numberOfLines={1}>{description}</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: `${statusColor}20` }]}>
                    <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
                    <Text style={[styles.statusText, { color: statusColor }]}>{statusText}</Text>
                </View>
            </View>

            {/* Data Content */}
            {available && children && (
                <View style={styles.content}>
                    {children}
                </View>
            )}
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    card: {
        marginHorizontal: SPACING.lg,
        marginBottom: SPACING.md,
        borderRadius: BORDER_RADIUS.lg,
        borderWidth: 1,
        overflow: 'hidden',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: SPACING.md,
    },
    iconBox: {
        width: 40,
        height: 40,
        borderRadius: BORDER_RADIUS.sm,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: SPACING.md,
    },
    titleContainer: {
        flex: 1,
    },
    name: {
        fontSize: FONT_SIZES.md,
        fontWeight: '600',
    },
    description: {
        fontSize: FONT_SIZES.xs,
        color: COLORS.textSecondary,
        marginTop: 1,
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: SPACING.sm,
        paddingVertical: SPACING.xs,
        borderRadius: 12,
    },
    statusDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        marginRight: 4,
    },
    statusText: {
        fontSize: FONT_SIZES.xs,
        fontWeight: '600',
    },
    content: {
        paddingHorizontal: SPACING.md,
        paddingBottom: SPACING.md,
    },
});
