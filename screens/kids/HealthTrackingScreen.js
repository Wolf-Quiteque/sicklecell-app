import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { LineChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';
import { Card } from '../../components';
import { Colors, Typography, Shadows } from '../../constants/Theme';

const { width } = Dimensions.get('window');

const HealthTrackingScreen = () => {
  const [selectedMetric, setSelectedMetric] = useState('pain');
  const [showLogModal, setShowLogModal] = useState(false);
  const [logValue, setLogValue] = useState(5);

  // Dummy data
  const metrics = {
    pain: {
      label: 'Pain Level',
      icon: 'bandage',
      color: Colors.error,
      data: [3, 4, 2, 5, 3, 2, 1],
      goal: 'Keep below 3',
    },
    energy: {
      label: 'Energy Level',
      icon: 'battery-charging',
      color: Colors.success,
      data: [70, 65, 80, 75, 85, 90, 95],
      goal: 'Maintain above 80',
    },
    hydration: {
      label: 'Hydration',
      icon: 'water',
      color: Colors.primary,
      data: [80, 85, 90, 75, 85, 95, 100],
      goal: '100% daily',
    },
    medication: {
      label: 'Medication',
      icon: 'medical',
      color: Colors.warning,
      data: [100, 100, 100, 100, 100, 100, 100],
      goal: '100% adherence',
    },
  };

  const recentLogs = [
    { id: 1, metric: 'Pain', value: 2, time: '2 hours ago', note: 'Mild headache' },
    { id: 2, metric: 'Hydration', value: 95, time: '4 hours ago', note: 'Drank 2L water' },
    { id: 3, metric: 'Medication', value: 100, time: '6 hours ago', note: 'Took morning dose' },
  ];

  const chartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      data: metrics[selectedMetric].data,
      color: (opacity = 1) => metrics[selectedMetric].color,
      strokeWidth: 2,
    }],
  };

  const chartConfig = {
    backgroundColor: Colors.surface,
    backgroundGradientFrom: Colors.surface,
    backgroundGradientTo: Colors.surface,
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(33, 150, 243, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: '6',
      strokeWidth: '2',
      stroke: Colors.primary,
    },
  };

  return (
    <ScrollView style={styles.container}>
      {/* Metric Selector */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.metricSelector}>
        {Object.entries(metrics).map(([key, metric]) => (
          <TouchableOpacity
            key={key}
            style={[
              styles.metricTab,
              selectedMetric === key && styles.metricTabActive,
              { borderLeftColor: metric.color },
            ]}
            onPress={() => setSelectedMetric(key)}
          >
            <Ionicons
              name={metric.icon}
              size={24}
              color={selectedMetric === key ? metric.color : Colors.textSecondary}
            />
            <Text
              style={[
                styles.metricTabText,
                selectedMetric === key && { color: metric.color },
              ]}
            >
              {metric.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Current Metric Card */}
      <Card gradient style={styles.metricCard}>
        <LinearGradient
          colors={[metrics[selectedMetric].color + '40', Colors.background]}
          style={styles.metricGradient}
        >
          <View style={styles.metricHeader}>
            <View>
              <Text style={styles.metricTitle}>{metrics[selectedMetric].label}</Text>
              <Text style={styles.metricGoal}>{metrics[selectedMetric].goal}</Text>
            </View>
            <View style={styles.currentValue}>
              <Text style={styles.valueText}>
                {selectedMetric === 'pain' ? 
                  `${metrics[selectedMetric].data[6]}/10` :
                  `${metrics[selectedMetric].data[6]}%`
                }
              </Text>
              <Text style={styles.valueLabel}>Today</Text>
            </View>
          </View>

          {/* Chart */}
          <LineChart
            data={chartData}
            width={width - 80}
            height={220}
            chartConfig={chartConfig}
            bezier
            style={styles.chart}
          />

          <TouchableOpacity
            style={styles.logButton}
            onPress={() => setShowLogModal(true)}
          >
            <Ionicons name="add-circle" size={24} color={Colors.surface} />
            <Text style={styles.logButtonText}>Log {metrics[selectedMetric].label}</Text>
          </TouchableOpacity>
        </LinearGradient>
      </Card>

      {/* Recent Logs */}
      <Text style={styles.sectionTitle}>Recent Logs</Text>
      {recentLogs.map((log) => (
        <Card key={log.id} style={styles.logCard}>
          <View style={styles.logHeader}>
            <View style={styles.logMetric}>
              <Ionicons
                name={metrics[log.metric.toLowerCase()]?.icon || 'checkmark-circle'}
                size={20}
                color={metrics[log.metric.toLowerCase()]?.color || Colors.primary}
              />
              <Text style={styles.logMetricText}>{log.metric}</Text>
            </View>
            <Text style={styles.logTime}>{log.time}</Text>
          </View>
          <View style={styles.logContent}>
            <Text style={styles.logValue}>
              {log.metric === 'Pain' ? `${log.value}/10` : `${log.value}%`}
            </Text>
            {log.note && <Text style={styles.logNote}>{log.note}</Text>}
          </View>
        </Card>
      ))}

      {/* Log Modal */}
      <Modal
        visible={showLogModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowLogModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              Log {metrics[selectedMetric].label}
            </Text>
            
            <View style={styles.sliderContainer}>
              <Text style={styles.sliderValue}>
                {selectedMetric === 'pain' ? `${logValue}/10` : `${logValue}%`}
              </Text>
              <View style={styles.slider}>
                {[...Array(selectedMetric === 'pain' ? 11 : 21)].map((_, i) => (
                  <TouchableOpacity
                    key={i}
                    style={[
                      styles.sliderTick,
                      i * (selectedMetric === 'pain' ? 10 : 5) <= logValue && 
                      { backgroundColor: metrics[selectedMetric].color },
                    ]}
                    onPress={() => setLogValue(i * (selectedMetric === 'pain' ? 10 : 5))}
                  />
                ))}
              </View>
              <View style={styles.sliderLabels}>
                <Text style={styles.sliderLabel}>0</Text>
                <Text style={styles.sliderLabel}>
                  {selectedMetric === 'pain' ? '10' : '100'}
                </Text>
              </View>
            </View>

            <TextInput
              style={styles.noteInput}
              placeholder="Add a note (optional)"
              multiline
              numberOfLines={3}
              placeholderTextColor={Colors.textSecondary}
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setShowLogModal(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.submitButton]}
                onPress={() => {
                  // Here you would save the log
                  setShowLogModal(false);
                }}
              >
                <LinearGradient
                  colors={[metrics[selectedMetric].color, metrics[selectedMetric].color + 'AA']}
                  style={styles.submitGradient}
                >
                  <Ionicons name="checkmark" size={20} color={Colors.surface} />
                  <Text style={styles.submitButtonText}>Save Log</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  metricSelector: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  metricTab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: Colors.surface,
    marginRight: 12,
    borderRadius: 12,
    borderLeftWidth: 4,
    ...Shadows.small,
  },
  metricTabActive: {
    backgroundColor: Colors.primary + '10',
  },
  metricTabText: {
    ...Typography.body,
    marginLeft: 8,
    fontWeight: '600',
  },
  metricCard: {
    margin: 20,
    marginTop: 16,
  },
  metricGradient: {
    padding: 20,
    borderRadius: 16,
  },
  metricHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  metricTitle: {
    ...Typography.h2,
    color: Colors.primaryDark,
  },
  metricGoal: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  currentValue: {
    alignItems: 'center',
  },
  valueText: {
    ...Typography.h1,
    color: Colors.primaryDark,
  },
  valueLabel: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  logButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    padding: 16,
    borderRadius: 12,
    marginTop: 20,
  },
  logButtonText: {
    ...Typography.body,
    color: Colors.surface,
    fontWeight: '600',
    marginLeft: 8,
  },
  sectionTitle: {
    ...Typography.h2,
    color: Colors.primaryDark,
    marginHorizontal: 20,
    marginTop: 8,
    marginBottom: 16,
  },
  logCard: {
    marginHorizontal: 20,
    marginBottom: 12,
  },
  logHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  logMetric: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logMetricText: {
    ...Typography.body,
    color: Colors.text,
    fontWeight: '600',
    marginLeft: 8,
  },
  logTime: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  logContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logValue: {
    ...Typography.h3,
    color: Colors.primaryDark,
  },
  logNote: {
    ...Typography.caption,
    color: Colors.textSecondary,
    flex: 1,
    marginLeft: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 30,
    minHeight: '50%',
  },
  modalTitle: {
    ...Typography.h2,
    color: Colors.primaryDark,
    marginBottom: 30,
    textAlign: 'center',
  },
  sliderContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  sliderValue: {
    ...Typography.h1,
    color: Colors.primary,
    marginBottom: 20,
  },
  slider: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 8,
  },
  sliderTick: {
    width: 8,
    height: 32,
    backgroundColor: Colors.border,
    borderRadius: 4,
  },
  sliderLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  sliderLabel: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  noteInput: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    marginBottom: 30,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalButton: {
    flex: 1,
    height: 56,
    borderRadius: 12,
    overflow: 'hidden',
  },
  cancelButton: {
    backgroundColor: Colors.border,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelButtonText: {
    ...Typography.body,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  submitButton: {
    marginLeft: 12,
  },
  submitGradient: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitButtonText: {
    ...Typography.body,
    color: Colors.surface,
    fontWeight: '600',
    marginLeft: 8,
  },
});

export default HealthTrackingScreen;