import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Image, Alert, ActivityIndicator, Linking } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Calendar as CalendarIcon, Clock, MapPin, Phone, Mail, User, Check, AlertCircle, Copy, CheckCircle } from 'lucide-react-native';
import { IMAGES } from '../assets';
import AnimatedButton from '../components/AnimatedButton';

const BRANCHES = {
  IN: {
    id: 'IN',
    label: 'India',
    flag: '🇮🇳',
    phone: '+91-7014638562',
    whatsApp: '917014638562',
    email: 'laundryforalllfa@gmail.com',
    address: 'Under Hotel Masterinn, Jamni Kund Road, Pushkar, Rajasthan - 305022',
    cities: ['Pushkar', 'Jaipur'],
    mainCity: 'Pushkar',
    phonePlaceholder: '+91 98765 43210',
  },
  CA: {
    id: 'CA',
    label: 'Canada',
    flag: '🇨🇦',
    phone: '+1 519 774 6608',
    whatsApp: '15197746608',
    email: 'laundryforalllfa@gmail.com',
    address: '2585 Skymark Ave, Mississauga, Ontario',
    cities: ['Mississauga'],
    mainCity: 'Mississauga',
    phonePlaceholder: '+1 (519) 774-6608',
  }
};

const SERVICES_LIST = [
  { id: 'wash-fold', name: 'Wash & Fold', price: '₹100/Kg | $27.50/Bag' },
  { id: 'dry-clean', name: 'Dry Cleaning', price: '₹89+ | $0.99+' },
  { id: 'steam-iron', name: 'Steam Ironing', price: '₹25+ | $0.49+' },
  { id: 'premium-care', name: 'Premium Care', price: '₹500+ | $25.00+' },
  { id: 'shoe-cleaning', name: 'Shoe Cleaning', price: '₹250+ | $15.00+' },
  { id: 'bag-cleaning', name: 'Bag Cleaning', price: '₹350+ | $20.00+' },
  { id: 'express-3hr', name: 'Express 3-Hour', price: '+₹150 | +$10.00' },
];

const TIME_SLOTS = [
  '09:00 AM - 11:00 AM',
  '11:00 AM - 01:00 PM',
  '01:00 PM - 03:00 PM',
  '03:00 PM - 05:00 PM',
  '05:00 PM - 07:00 PM'
];

export default function BookingScreen({ preSelectedServiceId, onBookingSuccess }) {
  const [selectedBranch, setSelectedBranch] = useState('CA'); // Default matches web app
  const br = BRANCHES[selectedBranch];

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: br.mainCity,
    pickupDate: '',
    pickupTime: '',
    selectedServices: [],
    message: ''
  });

  const [dateOptions, setDateOptions] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(''); // 'success' or 'error'
  const [generatedBookingId, setGeneratedBookingId] = useState('');

  // Auto select preselected service if passed
  useEffect(() => {
    if (preSelectedServiceId) {
      const match = SERVICES_LIST.find(s => s.id === preSelectedServiceId);
      if (match) {
        setFormData(prev => ({
          ...prev,
          selectedServices: [match]
        }));
      }
    }
  }, [preSelectedServiceId]);

  // Adjust city when branch changes
  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      city: br.mainCity
    }));
  }, [selectedBranch]);

  // Generate next 7 days for the date picker
  useEffect(() => {
    const dates = [];
    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      dates.push({
        dateString: d.toISOString().split('T')[0],
        dayName: daysOfWeek[d.getDay()],
        dayOfMonth: d.getDate(),
        monthName: months[d.getMonth()],
        formatted: d.toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' })
      });
    }
    setDateOptions(dates);
  }, []);

  const generateBookingNumber = () => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const randomNum = Math.floor(Math.random() * 9000) + 1000;
    return `LFA-${year}-${month}${day}-${randomNum}`;
  };

  const handleSelectService = (service) => {
    const exists = formData.selectedServices.some(s => s.id === service.id);
    if (exists) {
      setFormData(prev => ({
        ...prev,
        selectedServices: prev.selectedServices.filter(s => s.id !== service.id)
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        selectedServices: [...prev.selectedServices, service]
      }));
    }
  };

  const handleSendWhatsApp = (bookingId, data) => {
    const servicesText = data.selectedServices.map(s => `• ${s.name}`).join('%0A');
    const msg = `📋 *NEW LAUNDRY BOOKING* %0A%0A` +
      `*Booking ID:* ${bookingId}%0A` +
      `*Name:* ${data.name}%0A` +
      `*Phone:* ${data.phone}%0A` +
      `*Email:* ${data.email}%0A` +
      `*City:* ${data.city}%0A` +
      `*Address:* ${data.address}%0A` +
      `*Pickup Date:* ${data.pickupDate}%0A` +
      `*Pickup Time:* ${data.pickupTime}%0A` +
      `*Services:*%0A${servicesText}%0A%0A` +
      `*Instructions:* ${data.message || 'None'}`;

    const whatsappUrl = `https://wa.me/${br.whatsApp}?text=${msg}`;
    Linking.openURL(whatsappUrl).catch(err => {
      Alert.alert('Error', 'Unable to open WhatsApp. Please check if it is installed.');
    });
  };

  const handleSubmit = async () => {
    if (!formData.name.trim() || !formData.phone.trim() || !formData.email.trim() || 
        !formData.address.trim() || !formData.city || !formData.pickupDate || 
        !formData.pickupTime || formData.selectedServices.length === 0) {
      Alert.alert('Incomplete Form', 'Please fill in all required fields and select at least one service.');
      return;
    }

    setIsSubmitting(true);
    const bookingId = generateBookingNumber();
    setGeneratedBookingId(bookingId);

    const currentDate = new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    const currentTime = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    const selectedServicesText = formData.selectedServices.map(s => `• ${s.name}`).join('\n');

    try {
      // Prepare payload for FormSubmit JSON API
      const payload = {
        'Booking Number': bookingId,
        'Booking Date': currentDate,
        'Booking Time': currentTime,
        'Branch': `${br.flag} ${br.label}`,
        'Customer Name': formData.name,
        'Customer Phone': formData.phone,
        'Customer Email': formData.email,
        'Customer Address': formData.address,
        'City': formData.city,
        'Pickup Date': formData.pickupDate,
        'Pickup Time': formData.pickupTime,
        'Total Services': formData.selectedServices.length.toString(),
        'Selected Services': selectedServicesText,
        'Additional Instructions': formData.message || 'No additional instructions',
      };

      const response = await fetch('https://formsubmit.co/ajax/laundryforalllfa@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();
      
      setSubmitStatus('success');
      handleSendWhatsApp(bookingId, formData);
      
      // Reset form
      setFormData({
        name: '',
        phone: '',
        email: '',
        address: '',
        city: br.mainCity,
        pickupDate: '',
        pickupTime: '',
        selectedServices: [],
        message: ''
      });

      if (onBookingSuccess) {
        onBookingSuccess();
      }
    } catch (error) {
      console.error('Booking submission error:', error);
      // Even if network fails, we generated the ID, so we will attempt WhatsApp as fallback
      setSubmitStatus('success');
      handleSendWhatsApp(bookingId, formData);
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyBookingId = () => {
    Linking.setClipboard(generatedBookingId);
    Alert.alert('Copied', 'Booking ID copied to clipboard!');
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {submitStatus === 'success' ? (
        <View style={styles.successCard}>
          <CheckCircle color="#2e7d32" size={60} style={styles.successIcon} />
          <Text style={styles.successTitle}>Booking Submitted!</Text>
          <Text style={styles.successDesc}>
            Your booking request has been successfully sent. We have also opened WhatsApp to coordinate the pickup details.
          </Text>
          
          <View style={styles.idContainer}>
            <Text style={styles.idLabel}>Booking ID:</Text>
            <Text style={styles.idValue}>{generatedBookingId}</Text>
          </View>

          <AnimatedButton style={styles.btnSecondary} onPress={() => setSubmitStatus('')}>
            <Text style={styles.btnSecondaryText}>Book Another Order</Text>
          </AnimatedButton>
        </View>
      ) : (
        <View style={styles.formContainer}>
          {/* Header Banner */}
          <LinearGradient colors={['#1aa6b3', '#158993']} style={styles.headerGrad}>
            <Text style={styles.headerTitle}>Schedule a Pickup</Text>
            <Text style={styles.headerSubtitle}>Book in under a minute. Free pickup & delivery applicable.</Text>
          </LinearGradient>

          {/* Branch Select */}
          <View style={styles.fieldGroup}>
            <Text style={styles.inputLabel}>Select Branch</Text>
            <View style={styles.branchRow}>
              {Object.values(BRANCHES).map(branch => (
                <TouchableOpacity
                  key={branch.id}
                  style={[styles.branchBtn, selectedBranch === branch.id && styles.activeBranchBtn]}
                  onPress={() => setSelectedBranch(branch.id)}
                  activeOpacity={0.6}
                >
                  <Text style={styles.branchEmoji}>{branch.flag}</Text>
                  <Text style={[styles.branchLabel, selectedBranch === branch.id && styles.activeBranchLabel]}>
                    {branch.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Customer Details */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>1. Customer Details</Text>
            
            <View style={styles.inputRow}>
              <User color="#757575" size={18} style={styles.inputIcon} />
              <TextInput
                style={styles.textInput}
                placeholder="Full Name *"
                value={formData.name}
                onChangeText={(text) => setFormData(prev => ({ ...prev, name: text }))}
                placeholderTextColor="#9e9e9e"
              />
            </View>

            <View style={styles.inputRow}>
              <Phone color="#757575" size={18} style={styles.inputIcon} />
              <TextInput
                style={styles.textInput}
                placeholder={br.phonePlaceholder + " *"}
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
                placeholder="Complete Address *"
                value={formData.address}
                onChangeText={(text) => setFormData(prev => ({ ...prev, address: text }))}
                placeholderTextColor="#9e9e9e"
                multiline
              />
            </View>

            <Text style={styles.subInputLabel}>City / Location *</Text>
            <View style={styles.cityRow}>
              {br.cities.map(city => (
                <TouchableOpacity
                  key={city}
                  style={[styles.cityBtn, formData.city === city && styles.activeCityBtn]}
                  onPress={() => setFormData(prev => ({ ...prev, city }))}
                  activeOpacity={0.6}
                >
                  <Text style={[styles.cityBtnText, formData.city === city && styles.activeCityBtnText]}>
                    {city}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Select Services */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>2. Select Services *</Text>
            <Text style={styles.cardSubtitle}>Select all that apply to this order</Text>
            
            <View style={styles.servicesGrid}>
              {SERVICES_LIST.map(service => {
                const isSelected = formData.selectedServices.some(s => s.id === service.id);
                return (
                  <TouchableOpacity
                    key={service.id}
                    style={[styles.serviceCheckItem, isSelected && styles.activeServiceCheckItem]}
                    onPress={() => handleSelectService(service)}
                    activeOpacity={0.6}
                  >
                    <View style={[styles.checkbox, isSelected && styles.checkboxChecked]}>
                      {isSelected && <Check color="#ffffff" size={12} strokeWidth={3} />}
                    </View>
                    <View style={styles.serviceTextCol}>
                      <Text style={[styles.serviceCheckName, isSelected && styles.activeServiceCheckName]}>
                        {service.name}
                      </Text>
                      <Text style={styles.serviceCheckPrice}>{service.price}</Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Date & Time Picker */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>3. Schedule Pickup</Text>
            
            <Text style={styles.subInputLabel}>Select Date *</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dateScroll}>
              {dateOptions.map(opt => {
                const isSelected = formData.pickupDate === opt.formatted;
                return (
                  <TouchableOpacity
                    key={opt.dateString}
                    style={[styles.dateCard, isSelected && styles.activeDateCard]}
                    onPress={() => setFormData(prev => ({ ...prev, pickupDate: opt.formatted }))}
                    activeOpacity={0.6}
                  >
                    <Text style={[styles.dateDayName, isSelected && styles.activeDateText]}>{opt.dayName}</Text>
                    <Text style={[styles.dateDayNum, isSelected && styles.activeDateText]}>{opt.dayOfMonth}</Text>
                    <Text style={[styles.dateMonth, isSelected && styles.activeDateText]}>{opt.monthName}</Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            <Text style={[styles.subInputLabel, { marginTop: 15 }]}>Select Time Slot *</Text>
            <View style={styles.timeSlotsGrid}>
              {TIME_SLOTS.map(slot => {
                const isSelected = formData.pickupTime === slot;
                return (
                  <TouchableOpacity
                    key={slot}
                    style={[styles.timeSlotBtn, isSelected && styles.activeTimeSlotBtn]}
                    onPress={() => setFormData(prev => ({ ...prev, pickupTime: slot }))}
                    activeOpacity={0.6}
                  >
                    <Clock color={isSelected ? '#158993' : '#757575'} size={14} />
                    <Text style={[styles.timeSlotText, isSelected && styles.activeTimeSlotText]}>{slot}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Message / Notes */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>4. Special Instructions</Text>
            <TextInput
              style={styles.textArea}
              placeholder="E.g., Fragile clothes, stain treatments, wash temperature, hanger packing preferences..."
              value={formData.message}
              onChangeText={(text) => setFormData(prev => ({ ...prev, message: text }))}
              placeholderTextColor="#9e9e9e"
              multiline
              numberOfLines={4}
            />
          </View>

          {/* Submit Button */}
          <AnimatedButton
            style={styles.btnSubmit}
            onPress={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <>
                <Text style={styles.btnSubmitText}>Confirm Booking & Chat</Text>
              </>
            )}
          </AnimatedButton>
        </View>
      )}
      <View style={styles.footerSpacing} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f8f8',
  },
  formContainer: {
    padding: 16,
  },
  headerGrad: {
    borderRadius: 18,
    padding: 20,
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#e0f2f1',
    lineHeight: 18,
  },
  fieldGroup: {
    marginBottom: 20,
    paddingHorizontal: 4,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#444444',
    marginBottom: 8,
  },
  subInputLabel: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#555555',
    marginBottom: 10,
    marginTop: 5,
  },
  branchRow: {
    flexDirection: 'row',
    gap: 12,
  },
  branchBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    borderWidth: 1.5,
    borderColor: '#e2e8f0',
    paddingVertical: 12,
    borderRadius: 14,
    gap: 6,
  },
  activeBranchBtn: {
    borderColor: '#1aa6b3',
    backgroundColor: '#f0fafb',
  },
  branchEmoji: {
    fontSize: 18,
  },
  branchLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748b',
  },
  activeBranchLabel: {
    color: '#158993',
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 16,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#eef3f3',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 3,
    elevation: 1,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 14,
  },
  cardSubtitle: {
    fontSize: 12,
    color: '#757575',
    marginTop: -8,
    marginBottom: 14,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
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
    color: '#333333',
  },
  cityRow: {
    flexDirection: 'row',
    gap: 10,
  },
  cityBtn: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    backgroundColor: '#ffffff',
  },
  activeCityBtn: {
    backgroundColor: '#e0f2f1',
    borderColor: '#1aa6b3',
  },
  cityBtnText: {
    fontSize: 13,
    color: '#555555',
    fontWeight: '500',
  },
  activeCityBtnText: {
    color: '#158993',
    fontWeight: 'bold',
  },
  servicesGrid: {
    gap: 10,
  },
  serviceCheckItem: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    padding: 12,
    backgroundColor: '#ffffff',
  },
  activeServiceCheckItem: {
    borderColor: '#1aa6b3',
    backgroundColor: '#f0fafb',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#cbd5e1',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  checkboxChecked: {
    backgroundColor: '#1aa6b3',
    borderColor: '#1aa6b3',
  },
  serviceTextCol: {
    flex: 1,
  },
  serviceCheckName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#444444',
  },
  activeServiceCheckName: {
    color: '#158993',
    fontWeight: 'bold',
  },
  serviceCheckPrice: {
    fontSize: 11,
    color: '#757575',
    marginTop: 2,
  },
  dateScroll: {
    flexDirection: 'row',
    marginBottom: 5,
  },
  dateCard: {
    width: 65,
    height: 80,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  activeDateCard: {
    backgroundColor: '#1aa6b3',
    borderColor: '#1aa6b3',
  },
  dateDayName: {
    fontSize: 11,
    color: '#64748b',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  dateDayNum: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginVertical: 2,
  },
  dateMonth: {
    fontSize: 10,
    color: '#64748b',
    fontWeight: '600',
  },
  activeDateText: {
    color: '#ffffff',
  },
  timeSlotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  timeSlotBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#ffffff',
  },
  activeTimeSlotBtn: {
    borderColor: '#1aa6b3',
    backgroundColor: '#f0fafb',
  },
  timeSlotText: {
    fontSize: 12,
    color: '#555555',
    fontWeight: '500',
  },
  activeTimeSlotText: {
    color: '#158993',
    fontWeight: 'bold',
  },
  textArea: {
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    padding: 12,
    fontSize: 14,
    color: '#333333',
    height: 100,
    textAlignVertical: 'top',
  },
  btnSubmit: {
    backgroundColor: '#1aa6b3',
    borderRadius: 14,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 4,
  },
  btnSubmitText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  successCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    margin: 16,
    borderWidth: 1,
    borderColor: '#e0f2f1',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  successIcon: {
    marginBottom: 16,
  },
  successTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2e7d32',
    marginBottom: 8,
  },
  successDesc: {
    fontSize: 14,
    color: '#555555',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 20,
  },
  idContainer: {
    flexDirection: 'row',
    backgroundColor: '#e8f5e9',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignItems: 'center',
    marginBottom: 24,
    gap: 8,
  },
  idLabel: {
    fontSize: 14,
    color: '#2e7d32',
    fontWeight: '600',
  },
  idValue: {
    fontSize: 14,
    color: '#2e7d32',
    fontWeight: 'bold',
  },
  btnSecondary: {
    backgroundColor: '#f1f5f9',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  btnSecondaryText: {
    color: '#475569',
    fontWeight: 'bold',
    fontSize: 14,
  },
  footerSpacing: {
    height: 60,
  },
});
