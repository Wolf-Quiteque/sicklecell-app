import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Shadows } from '../../constants/Theme';

const SignupScreen = ({ navigation }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    childName: '',
    childAge: '',
    role: '',
  });

  const handleNext = () => {
    if (step === 1 && (!formData.email || !formData.password || !formData.confirmPassword)) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    if (step === 1 && formData.password !== formData.confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }
    if (step === 2 && (!formData.firstName || !formData.lastName)) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
    else navigation.goBack();
  };

  const handleRoleSelect = (role) => {
    setFormData({ ...formData, role });
    // In real app, this would create the account
    navigation.navigate('RoleSelection');
  };

  const updateField = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Create Your Account</Text>
            <Text style={styles.stepDescription}>Enter your email and password</Text>
            
            <View style={styles.inputContainer}>
              <Ionicons name="mail" size={20} color={Colors.textSecondary} />
              <TextInput
                style={styles.input}
                placeholder="Email Address"
                placeholderTextColor={Colors.textSecondary}
                value={formData.email}
                onChangeText={(value) => updateField('email', value)}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View style={styles.inputContainer}>
              <Ionicons name="lock-closed" size={20} color={Colors.textSecondary} />
              <TextInput
                style={styles.input}
                placeholder="Password"
                placeholderTextColor={Colors.textSecondary}
                value={formData.password}
                onChangeText={(value) => updateField('password', value)}
                secureTextEntry
              />
            </View>

            <View style={styles.inputContainer}>
              <Ionicons name="lock-closed" size={20} color={Colors.textSecondary} />
              <TextInput
                style={styles.input}
                placeholder="Confirm Password"
                placeholderTextColor={Colors.textSecondary}
                value={formData.confirmPassword}
                onChangeText={(value) => updateField('confirmPassword', value)}
                secureTextEntry
              />
            </View>
          </View>
        );

      case 2:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Tell Us About You</Text>
            <Text style={styles.stepDescription}>Basic information to get started</Text>
            
            <View style={styles.inputContainer}>
              <Ionicons name="person" size={20} color={Colors.textSecondary} />
              <TextInput
                style={styles.input}
                placeholder="First Name"
                placeholderTextColor={Colors.textSecondary}
                value={formData.firstName}
                onChangeText={(value) => updateField('firstName', value)}
              />
            </View>

            <View style={styles.inputContainer}>
              <Ionicons name="person" size={20} color={Colors.textSecondary} />
              <TextInput
                style={styles.input}
                placeholder="Last Name"
                placeholderTextColor={Colors.textSecondary}
                value={formData.lastName}
                onChangeText={(value) => updateField('lastName', value)}
              />
            </View>

            <View style={styles.inputContainer}>
              <Ionicons name="people" size={20} color={Colors.textSecondary} />
              <TextInput
                style={styles.input}
                placeholder="Child's Name (Optional)"
                placeholderTextColor={Colors.textSecondary}
                value={formData.childName}
                onChangeText={(value) => updateField('childName', value)}
              />
            </View>

            <View style={styles.inputContainer}>
              <Ionicons name="calendar" size={20} color={Colors.textSecondary} />
              <TextInput
                style={styles.input}
                placeholder="Child's Age (Optional)"
                placeholderTextColor={Colors.textSecondary}
                value={formData.childAge}
                onChangeText={(value) => updateField('childAge', value)}
                keyboardType="numeric"
              />
            </View>
          </View>
        );

      case 3:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Who Are You?</Text>
            <Text style={styles.stepDescription}>Select your role in the community</Text>
            
            <TouchableOpacity 
              style={styles.roleButton}
              onPress={() => handleRoleSelect('kid')}
            >
              <LinearGradient
                colors={[Colors.kidAccent, Colors.kidAccent + '80']}
                style={styles.roleGradient}
              >
                <Ionicons name="happy" size={32} color={Colors.surface} />
                <Text style={styles.roleTitle}>I'm a Kid</Text>
                <Text style={styles.roleDescription}>
                  Join other kids facing similar challenges
                </Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.roleButton}
              onPress={() => handleRoleSelect('parent')}
            >
              <LinearGradient
                colors={[Colors.parentAccent, Colors.parentAccent + '80']}
                style={styles.roleGradient}
              >
                <Ionicons name="people" size={32} color={Colors.surface} />
                <Text style={styles.roleTitle}>I'm a Parent</Text>
                <Text style={styles.roleDescription}>
                  Connect with other parents for support
                </Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.roleButton}
              onPress={() => handleRoleSelect('supporter')}
            >
              <LinearGradient
                colors={[Colors.communityAccent, Colors.communityAccent + '80']}
                style={styles.roleGradient}
              >
                <Ionicons name="heart" size={32} color={Colors.surface} />
                <Text style={styles.roleTitle}>I'm a Supporter</Text>
                <Text style={styles.roleDescription}>
                  Help and support the community
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        );
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[Colors.primary, Colors.primaryLight]}
        style={styles.header}
      >
        <TouchableOpacity 
          style={styles.backButton}
          onPress={handleBack}
        >
          <Ionicons name="arrow-back" size={24} color={Colors.surface} />
        </TouchableOpacity>
        <View style={styles.progressBar}>
          {[1, 2, 3].map((num) => (
            <View 
              key={num}
              style={[
                styles.progressDot,
                step >= num && styles.progressDotActive,
              ]}
            />
          ))}
        </View>
        <Text style={styles.stepIndicator}>Step {step} of 3</Text>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {renderStep()}

        {step < 3 && (
          <TouchableOpacity 
            style={styles.nextButton}
            onPress={handleNext}
          >
            <LinearGradient
              colors={[Colors.primary, Colors.primaryLight]}
              style={styles.nextGradient}
            >
              <Text style={styles.nextButtonText}>
                {step === 2 ? 'Continue' : 'Next'}
              </Text>
              <Ionicons name="arrow-forward" size={20} color={Colors.surface} />
            </LinearGradient>
          </TouchableOpacity>
        )}

        <View style={styles.termsContainer}>
          <Text style={styles.termsText}>
            By signing up, you agree to our{' '}
            <Text style={styles.termsLink}>Terms of Service</Text> and{' '}
            <Text style={styles.termsLink}>Privacy Policy</Text>
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  backButton: {
    marginBottom: 20,
  },
  progressBar: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  progressDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.surface + '40',
    marginHorizontal: 8,
  },
  progressDotActive: {
    backgroundColor: Colors.surface,
    width: 24,
  },
  stepIndicator: {
    ...Typography.body,
    color: Colors.surface,
    textAlign: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  stepContainer: {
    marginBottom: 40,
  },
  stepTitle: {
    ...Typography.h1,
    color: Colors.primaryDark,
    textAlign: 'center',
    marginBottom: 8,
  },
  stepDescription: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 32,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
    ...Shadows.small,
  },
  input: {
    flex: 1,
    ...Typography.body,
    color: Colors.text,
    marginHorizontal: 12,
  },
  roleButton: {
    height: 120,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    ...Shadows.medium,
  },
  roleGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  roleTitle: {
    ...Typography.h3,
    color: Colors.surface,
    marginTop: 12,
    marginBottom: 4,
  },
  roleDescription: {
    ...Typography.caption,
    color: Colors.surface,
    opacity: 0.9,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  nextButton: {
    height: 56,
    borderRadius: 28,
    overflow: 'hidden',
    marginBottom: 24,
    ...Shadows.medium,
  },
  nextGradient: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextButtonText: {
    ...Typography.h3,
    color: Colors.surface,
    fontWeight: '600',
    marginRight: 8,
  },
  termsContainer: {
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  termsText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
  },
  termsLink: {
    color: Colors.primary,
    fontWeight: '600',
  },
});

export default SignupScreen;