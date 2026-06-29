import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert, ActivityIndicator, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Award, Briefcase, DollarSign, MapPin, Phone, Mail, User, ShieldCheck, CheckCircle2, ChevronDown, Check } from 'lucide-react-native';
import { IMAGES } from '../assets';
import AnimatedButton from '../components/AnimatedButton';

const INVESTMENT_OPTIONS = [
  '₹10 Lakhs - ₹15 Lakhs ($15k - $22k USD)',
  '₹15 Lakhs - ₹20 Lakhs ($22k - $30k USD)',
  '₹20 Lakhs - ₹25 Lakhs ($30k - $38k USD)',
  '₹25 Lakhs+',
];

export default function FranchiseScreen() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    investment: INVESTMENT_OPTIONS[0],
    experience: '',
    message: '',
  });

  const [showDropdown, setShowDropdown] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const benefits = [
    { title: 'Proven Business Model', desc: 'Recession-proof industry with steady repeat customers.' },
    { title: 'Advanced Technology', desc: 'Includes proprietary POS, booking system, and owner dashboards.' },
    { title: 'Full Staff Training', desc: 'Comprehensive operation training for laundry technicians and managers.' },
    { title: 'Marketing Support', desc: 'Nationwide advertising, Google Maps setup, and digital launch strategies.' },
  ];

  const handleSubmit = async () => {
    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.location.trim()) {
      Alert.alert('Required Fields', 'Please fill in Name, Email, Phone, and Preferred Location.');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('');

    try {
      const payload = {
        _subject: '💼 New Franchise Inquiry - LaundryForAll',
        Name: formData.name,
        Email: formData.email,
        Phone: formData.phone,
        'Preferred Location': formData.location,
        'Investment Bracket': formData.investment,
        'Business Experience': formData.experience || 'None reported',
        'Customer Notes': formData.message || 'No additional details',
      };

      const response = await fetch('https://formsubmit.co/ajax/laundryforalllfa@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({
          name: '',
          email: '',
          phone: '',
          location: '',
          investment: INVESTMENT_OPTIONS[0],
          experience: '',
          message: '',
        });
        Alert.alert('Inquiry Sent', 'Thank you for your interest! Our Franchise Relations team will reach out to you within 24-48 hours.');
      } else {
        setSubmitStatus('error');
        Alert.alert('Submission Failed', 'Something went wrong. Please check your internet connection and try again.');
      }
    } catch (error) {
      console.error('Franchise submit error:', error);
      setSubmitStatus('error');
      Alert.alert('Connection Error', 'Failed to connect to servers. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Banner */}
      <View style={styles.bannerContainer}>
        <Image source={IMAGES.franchiseBg} style={styles.bannerImage} resizeMode="cover" />
        <LinearGradient
          colors={['rgba(21, 137, 147, 0.82)', 'rgba(14, 95, 102, 0.92)']}
          style={styles.bannerOverlay}
        >
          <Text style={styles.headerTitle}>Partner with LaundryForAll</Text>
          <Text style={styles.headerSubtitle}>
            Start your own highly profitable laundry franchise. Join India's fastest-growing smart laundry network.
          </Text>
        </LinearGradient>
      </View>

      {/* Program Benefits */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Why Partner With Us?</Text>
        <View style={styles.benefitsGrid}>
          {benefits.map((b, i) => (
            <View key={i} style={styles.benefitCard}>
              <CheckCircle2 color="#1aa6b3" size={20} style={styles.benefitIcon} />
              <View style={styles.benefitInfo}>
                <Text style={styles.benefitTitle}>{b.title}</Text>
                <Text style={styles.benefitDesc}>{b.desc}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Models / Metrics */}
      <View style={[styles.section, styles.greyBg]}>
        <Text style={styles.sectionTitle}>Franchise Economics</Text>
        <View style={styles.metricsRow}>
          <View style={styles.metricCard}>
            <DollarSign color="#1aa6b3" size={24} />
            <Text style={styles.metricValue}>35% - 40%</Text>
            <Text style={styles.metricLabel}>Profit Margins</Text>
          </View>
          <View style={styles.metricCard}>
            <Briefcase color="#1aa6b3" size={24} />
            <Text style={styles.metricValue}>12-18 Mon</Text>
            <Text style={styles.metricLabel}>ROI Period</Text>
          </View>
          <View style={styles.metricCard}>
            <Award color="#1aa6b3" size={24} />
            <Text style={styles.metricValue}>100%</Text>
            <Text style={styles.metricLabel}>Operational Support</Text>
          </View>
        </View>
      </View>

      {/* Application Form */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Franchise Application Form</Text>
        <Text style={styles.sectionSubtitle}>Submit your details to receive our franchise information deck</Text>

        <View style={styles.formCard}>
          <View style={styles.inputRow}>
            <User color="#757575" size={18} style={styles.inputIcon} />
            <TextInput
              style={styles.textInput}
              placeholder="Your Name *"
              value={formData.name}
              onChangeText={(text) => setFormData(prev => ({ ...prev, name: text }))}
              placeholderTextColor="#9e9e9e"
            />
          </View>

          <View style={styles.inputRow}>
            <Phone color="#757575" size={18} style={styles.inputIcon} />
            <TextInput
              style={styles.textInput}
              placeholder="Phone Number *"
              value={formData.phone}
              onChangeText={(text) => setFormData(prev => ({ ...prev, phone: text }))}
              keyboardType="phone-pad"
              placeholderTextColor="#9e9e9e"
            />
          </View>

          <View style={styles.inputRow}>
            <Mail color="#757575" size={18} style={styles.inputIcon} />
            <TextInput
              style={styles.textInput}
              placeholder="Email Address *"
              value={formData.email}
              onChangeText={(text) => setFormData(prev => ({ ...prev, email: text }))}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor="#9e9e9e"
            />
          </View>

          <View style={styles.inputRow}>
            <MapPin color="#757575" size={18} style={styles.inputIcon} />
            <TextInput
              style={styles.textInput}
              placeholder="Preferred Location (City/State) *"
              value={formData.location}
              onChangeText={(text) => setFormData(prev => ({ ...prev, location: text }))}
              placeholderTextColor="#9e9e9e"
            />
          </View>

          {/* Custom Select / Dropdown */}
          <Text style={styles.selectLabel}>Investment Capacity</Text>
          <AnimatedButton
            style={styles.dropdownTrigger}
            onPress={() => setShowDropdown(!showDropdown)}
          >
            <Text style={styles.dropdownTriggerText}>{formData.investment}</Text>
            <ChevronDown color="#757575" size={18} />
          </AnimatedButton>

          {showDropdown && (
            <View style={styles.dropdownList}>
              {INVESTMENT_OPTIONS.map((opt) => (
                <TouchableOpacity
                  key={opt}
                  style={[styles.dropdownItem, formData.investment === opt && styles.dropdownItemActive]}
                  onPress={() => {
                    setFormData(prev => ({ ...prev, investment: opt }));
                    setShowDropdown(false);
                  }}
                >
                  <Text style={[styles.dropdownItemText, formData.investment === opt && styles.dropdownItemTextActive]}>
                    {opt}
                  </Text>
                  {formData.investment === opt && <Check color="#1aa6b3" size={16} />}
                </TouchableOpacity>
              ))}
            </View>
          )}

          <View style={styles.inputRow}>
            <Briefcase color="#757575" size={18} style={styles.inputIcon} />
            <TextInput
              style={styles.textInput}
              placeholder="Current Profession/Business Experience"
              value={formData.experience}
              onChangeText={(text) => setFormData(prev => ({ ...prev, experience: text }))}
              placeholderTextColor="#9e9e9e"
            />
          </View>

          <TextInput
            style={styles.textArea}
            placeholder="Tell us about yourself and why you want to start a laundry franchise..."
            value={formData.message}
            onChangeText={(text) => setFormData(prev => ({ ...prev, message: text }))}
            placeholderTextColor="#9e9e9e"
            multiline
            numberOfLines={4}
          />

          <AnimatedButton
            style={styles.btnSubmit}
            onPress={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text style={styles.btnSubmitText}>Submit Franchise Inquiry</Text>
            )}
          </AnimatedButton>
        </View>
      </View>
      <View style={styles.footerSpacing} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  bannerContainer: {
    height: 180,
    position: 'relative',
    overflow: 'hidden',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
  bannerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    backgroundColor: 'rgba(14, 95, 102, 0.6)',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#e0f2f1',
    textAlign: 'center',
    lineHeight: 18,
    paddingHorizontal: 10,
  },
  section: {
    paddingVertical: 30,
    paddingHorizontal: 20,
  },
  greyBg: {
    backgroundColor: '#f8fafc',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0e5f66',
    marginBottom: 16,
    textAlign: 'center',
  },
  sectionSubtitle: {
    fontSize: 13,
    color: '#158993',
    textAlign: 'center',
    marginTop: -10,
    marginBottom: 20,
  },
  benefitsGrid: {
    gap: 15,
  },
  benefitCard: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#edf2f2',
    alignItems: 'flex-start',
  },
  benefitIcon: {
    marginRight: 12,
    marginTop: 2,
  },
  benefitInfo: {
    flex: 1,
  },
  benefitTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0e5f66',
    marginBottom: 4,
  },
  benefitDesc: {
    fontSize: 12,
    color: '#134044',
    lineHeight: 16,
  },
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  metricCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 14,
    paddingVertical: 18,
    paddingHorizontal: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  metricValue: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#158993',
    marginVertical: 6,
    textAlign: 'center',
  },
  metricLabel: {
    fontSize: 11,
    color: '#134044',
    textAlign: 'center',
  },
  formCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 12,
    height: 48,
  },
  inputIcon: {
    marginRight: 10,
  },
  textInput: {
    flex: 1,
    fontSize: 14,
    color: '#1a3b40',
  },
  selectLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#134044',
    marginBottom: 6,
    paddingLeft: 2,
  },
  dropdownTrigger: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    paddingHorizontal: 14,
    marginBottom: 14,
    height: 48,
  },
  dropdownTriggerText: {
    fontSize: 14,
    color: '#1a3b40',
  },
  dropdownList: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    marginTop: -8,
    marginBottom: 14,
    overflow: 'hidden',
  },
  dropdownItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: '#f1f5f9',
  },
  dropdownItemActive: {
    backgroundColor: '#f0fafb',
  },
  dropdownItemText: {
    fontSize: 13,
    color: '#134044',
  },
  dropdownItemTextActive: {
    color: '#158993',
    fontWeight: 'bold',
  },
  textArea: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    padding: 12,
    fontSize: 14,
    color: '#1a3b40',
    height: 100,
    textAlignVertical: 'top',
    marginBottom: 16,
  },
  btnSubmit: {
    backgroundColor: '#1aa6b3',
    borderRadius: 12,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  btnSubmitText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  footerSpacing: {
    height: 60,
  },
});
