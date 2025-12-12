import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Linking,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../../components';
import { Colors, Typography, Shadows } from '../../constants/Theme';

const EmergencyHelpScreen = () => {
  const [emergencyActivated, setEmergencyActivated] = useState(false);

  const emergencyContacts = [
    { id: 1, name: 'Emergency Services', number: '911', icon: 'alert-circle', color: Colors.error },
    { id: 2, name: 'Dr. Johnson', number: '+1-555-0123', icon: 'medical', color: Colors.primary },
    { id: 3, name: 'Hospital', number: '+1-555-0124', icon: 'business', color: Colors.warning },
    { id: 4, name: 'Mom', number: '+1-555-0125', icon: 'person', color: Colors.success },
  ];

  const emergencyInstructions = [
    'Stay calm and find a safe place',
    'Take your emergency medication if prescribed',
    'Use heat packs for pain relief',
    'Drink plenty of water',
    'Contact your emergency contact immediately',
  ];

  const handleEmergencyCall = () => {
    Alert.alert(
      'Emergency Alert',
      'This will call emergency services and notify your emergency contacts. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Call Emergency',
          style: 'destructive',
          onPress: () => {
            setEmergencyActivated(true);
            Linking.openURL('tel:911');
            // In real app, send alerts to emergency contacts
            setTimeout(() => setEmergencyActivated(false), 5000);
          },
        },
      ]
    );
  };

  const handleContactCall = (number) => {
    Linking.openURL(`tel:${number}`);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Emergency Button */}
      <TouchableOpacity
        style={styles.mainEmergencyButton}
        onPress={handleEmergencyCall}
        disabled={emergencyActivated}
      >
        <LinearGradient
          colors={emergencyActivated ? ['#FF5252', '#FF8A80'] : [Colors.error, '#FF5252']}
          style={styles.emergencyGradient}
        >
          <View style={styles.emergencyIconContainer}>
            <Ionicons name="alert-circle" size={64} color={Colors.surface} />
            {emergencyActivated && (
              <View style={styles.pulseCircle} />
            )}
          </View>
          <Text style={styles.emergencyTitle}>
            {emergencyActivated ? 'HELP IS ON THE WAY!' : 'EMERGENCY HELP'}
          </Text>
          <Text style={styles.emergencySubtitle}>
            {emergencyActivated 
              ? 'Emergency services have been notified'
              : 'Tap in case of emergency'
            }
          </Text>
        </LinearGradient>
      </TouchableOpacity>

      {/* Emergency Instructions */}
      <Card style={styles.instructionsCard}>
        <Text style={styles.cardTitle}>What to do in an emergency:</Text>
        {emergencyInstructions.map((instruction, index) => (
          <View key={index} style={styles.instructionItem}>
            <View style={styles.instructionNumber}>
              <Text style={styles.instructionNumberText}>{index + 1}</Text>
            </View>
            <Text style={styles.instructionText}>{instruction}</Text>
          </View>
        ))}
      </Card>

      {/* Emergency Contacts */}
      <Text style={styles.sectionTitle}>Emergency Contacts</Text>
      {emergencyContacts.map((contact) => (
        <Card key={contact.id} style={styles.contactCard}>
          <View style={styles.contactInfo}>
            <View style={[styles.contactIcon, { backgroundColor: contact.color + '20' }]}>
              <Ionicons name={contact.icon} size={24} color={contact.color} />
            </View>
            <View>
              <Text style={styles.contactName}>{contact.name}</Text>
              <Text style={styles.contactNumber}>{contact.number}</Text>
            </View>
          </View>
          <TouchableOpacity
            style={styles.callButton}
            onPress={() => handleContactCall(contact.number)}
          >
            <Ionicons name="call" size={24} color={Colors.primary} />
          </TouchableOpacity>
        </Card>
      ))}

      {/* Recent Hospital Visits */}
      <Text style={styles.sectionTitle}>Recent Hospital Info</Text>
      <Card>
        <View style={styles.hospitalInfo}>
          <Ionicons name="hospital" size={32} color={Colors.primary} />
          <View style={styles.hospitalDetails}>
            <Text style={styles.hospitalName}>Children's Medical Center</Text>
            <Text style={styles.hospitalAddress}>123 Health Street, Medical City</Text>
            <Text style={styles.hospitalContact}>Phone: +1-555-0124</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.directionsButton}>
          <Ionicons name="navigate" size={20} color={Colors.primary} />
          <Text style={styles.directionsText}>Get Directions</Text>
        </TouchableOpacity>
      </Card>

      {/* Medical Information */}
      <Text style={styles.sectionTitle}>Medical Information</Text>
      <Card>
        <View style={styles.medicalItem}>
          <Text style={styles.medicalLabel}>Blood Type:</Text>
          <Text style={styles.medicalValue}>O+</Text>
        </View>
        <View style={styles.medicalItem}>
          <Text style={styles.medicalLabel}>Allergies:</Text>
          <Text style={styles.medicalValue}>Penicillin, Peanuts</Text>
        </View>
        <View style={styles.medicalItem}>
          <Text style={styles.medicalLabel}>Current Medication:</Text>
          <Text style={styles.medicalValue}>Hydroxyurea 500mg daily</Text>
        </View>
        <View style={styles.medicalItem}>
          <Text style={styles.medicalLabel}>Primary Doctor:</Text>
          <Text style={styles.medicalValue}>Dr. Sarah Johnson</Text>
        </View>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  mainEmergencyButton: {
    margin: 20,
    borderRadius: 20,
    ...Shadows.large,
  },
  emergencyGradient: {
    padding: 40,
    borderRadius: 20,
    alignItems: 'center',
  },
  emergencyIconContainer: {
    position: 'relative',
    marginBottom: 20,
  },
  pulseCircle: {
    position: 'absolute',
    top: -20,
    left: -20,
    right: -20,
    bottom: -20,
    borderRadius: 100,
    borderWidth: 4,
    borderColor: Colors.error + '80',
    animation: 'pulse 2s infinite',
  },
  emergencyTitle: {
    ...Typography.h1,
    color: Colors.surface,
    textAlign: 'center',
    marginBottom: 8,
  },
  emergencySubtitle: {
    ...Typography.body,
    color: Colors.surface,
    textAlign: 'center',
    opacity: 0.9,
  },
  instructionsCard: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  cardTitle: {
    ...Typography.h3,
    color: Colors.primaryDark,
    marginBottom: 16,
  },
  instructionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  instructionNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  instructionNumberText: {
    ...Typography.caption,
    color: Colors.surface,
    fontWeight: 'bold',
  },
  instructionText: {
    ...Typography.body,
    color: Colors.text,
    flex: 1,
  },
  sectionTitle: {
    ...Typography.h2,
    color: Colors.primaryDark,
    marginHorizontal: 20,
    marginBottom: 16,
  },
  contactCard: {
    marginHorizontal: 20,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  contactInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  contactIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  contactName: {
    ...Typography.body,
    color: Colors.text,
    fontWeight: '600',
  },
  contactNumber: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  callButton: {
    padding: 12,
    backgroundColor: Colors.primary + '10',
    borderRadius: 12,
  },
  hospitalInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  hospitalDetails: {
    marginLeft: 16,
    flex: 1,
  },
  hospitalName: {
    ...Typography.body,
    color: Colors.text,
    fontWeight: '600',
    marginBottom: 4,
  },
  hospitalAddress: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginBottom: 2,
  },
  hospitalContact: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  directionsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    backgroundColor: Colors.primary + '10',
    borderRadius: 12,
  },
  directionsText: {
    ...Typography.body,
    color: Colors.primary,
    fontWeight: '600',
    marginLeft: 8,
  },
  medicalItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  medicalLabel: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  medicalValue: {
    ...Typography.body,
    color: Colors.text,
    fontWeight: '600',
  },
});

export default EmergencyHelpScreen;