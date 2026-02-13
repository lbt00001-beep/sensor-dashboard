import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SPACING, FONT_SIZES } from '../styles/theme';

export function CoordinateDisplay({ x, y, z, unit, accentColor }) {
    const format = (val) => (typeof val === 'number' ? val.toFixed(2) : '—');

    return (
        <View style={styles.container}>
            <AxisValue label="X" value={format(x)} color="#F85149" />
            <AxisValue label="Y" value={format(y)} color="#3FB950" />
            <AxisValue label="Z" value={format(z)} color="#58A6FF" />
            {unit && <Text style={styles.unit}>{unit}</Text>}
        </View>
    );
}

function AxisValue({ label, value, color }) {
    return (
        <View style={styles.axis}>
            <Text style={[styles.axisLabel, { color }]}>{label}</Text>
            <Text style={[styles.axisValue, { color: COLORS.text }]}>{value}</Text>
        </View>
    );
}

export function DataRow({ label, value, unit, accentColor }) {
    return (
        <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>{label}</Text>
            <View style={styles.dataValueContainer}>
                <Text style={[styles.dataValue, accentColor && { color: accentColor }]}>
                    {value ?? '—'}
                </Text>
                {unit && <Text style={styles.dataUnit}>{unit}</Text>}
            </View>
        </View>
    );
}

export function CompassDisplay({ heading, accentColor }) {
    const getDirection = (deg) => {
        if (deg >= 337.5 || deg < 22.5) return 'N';
        if (deg >= 22.5 && deg < 67.5) return 'NE';
        if (deg >= 67.5 && deg < 112.5) return 'E';
        if (deg >= 112.5 && deg < 157.5) return 'SE';
        if (deg >= 157.5 && deg < 202.5) return 'S';
        if (deg >= 202.5 && deg < 247.5) return 'SO';
        if (deg >= 247.5 && deg < 292.5) return 'O';
        if (deg >= 292.5 && deg < 337.5) return 'NO';
        return 'N';
    };

    return (
        <View style={styles.compassContainer}>
            <View style={[styles.compassCircle, { borderColor: accentColor }]}>
                <Text style={[styles.compassDegrees, { color: accentColor }]}>{heading}°</Text>
                <Text style={[styles.compassDirection, { color: COLORS.text }]}>
                    {getDirection(heading)}
                </Text>
            </View>
            <View style={styles.compassLabels}>
                <DataRow label="Rumbo" value={`${heading}°`} accentColor={accentColor} />
                <DataRow label="Dirección" value={getDirection(heading)} accentColor={accentColor} />
            </View>
        </View>
    );
}

export function ProgressBar({ value, maxValue, accentColor, label }) {
    const percentage = Math.min((value / maxValue) * 100, 100);

    return (
        <View style={styles.progressContainer}>
            <View style={styles.progressHeader}>
                <Text style={styles.dataLabel}>{label}</Text>
                <Text style={[styles.dataValue, { color: accentColor }]}>
                    {Math.round(percentage)}%
                </Text>
            </View>
            <View style={styles.progressTrack}>
                <View
                    style={[
                        styles.progressFill,
                        { width: `${percentage}%`, backgroundColor: accentColor },
                    ]}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.03)',
        borderRadius: 8,
        padding: SPACING.sm,
    },
    axis: {
        flex: 1,
        alignItems: 'center',
    },
    axisLabel: {
        fontSize: FONT_SIZES.xs,
        fontWeight: '700',
        marginBottom: 2,
    },
    axisValue: {
        fontSize: FONT_SIZES.lg,
        fontWeight: '600',
        fontVariant: ['tabular-nums'],
    },
    unit: {
        fontSize: FONT_SIZES.xs,
        color: COLORS.textMuted,
        marginLeft: SPACING.sm,
    },
    dataRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: SPACING.xs,
    },
    dataLabel: {
        fontSize: FONT_SIZES.sm,
        color: COLORS.textSecondary,
    },
    dataValueContainer: {
        flexDirection: 'row',
        alignItems: 'baseline',
    },
    dataValue: {
        fontSize: FONT_SIZES.md,
        fontWeight: '700',
        color: COLORS.text,
        fontVariant: ['tabular-nums'],
    },
    dataUnit: {
        fontSize: FONT_SIZES.xs,
        color: COLORS.textMuted,
        marginLeft: 3,
    },
    compassContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    compassCircle: {
        width: 72,
        height: 72,
        borderRadius: 36,
        borderWidth: 2,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: SPACING.md,
        backgroundColor: 'rgba(255,255,255,0.03)',
    },
    compassDegrees: {
        fontSize: FONT_SIZES.lg,
        fontWeight: '700',
        fontVariant: ['tabular-nums'],
    },
    compassDirection: {
        fontSize: FONT_SIZES.xs,
        fontWeight: '600',
        marginTop: -2,
    },
    compassLabels: {
        flex: 1,
    },
    progressContainer: {
        marginTop: SPACING.xs,
    },
    progressHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: SPACING.xs,
    },
    progressTrack: {
        height: 6,
        backgroundColor: 'rgba(255,255,255,0.08)',
        borderRadius: 3,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        borderRadius: 3,
    },
});
