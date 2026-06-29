import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert, ActivityIndicator, Linking } from 'react-native';
import { Phone, Mail, MapPin, ChevronDown, ChevronUp, Send, MessageSquare, Info } from 'lucide-react-native';
import AnimatedButton from '../components/AnimatedButton';

const FAQS = [
  {
    q: 'How do you charge for laundry?',
    a: 'We offer per-kilogram pricing for wash and fold laundry (with a minimum order weight/cost), flat-rate pricing for bedding items (blankets, comforters), and per-piece rates for steam ironing and dry cleaning services. Select the "Price Sheets" tab under Services to see full rates.'
  },
  {
    q: 'Are my clothes washed with other customers\' clothes?',
    a: 'Absolutely not. Hygiene is our top priority. We wash every customer\'s clothes separately in independent, dedicated machine loads. We never mix garments from different orders.'
  },
  {
    q: 'What is the standard turnaround time?',
    a: 'Our standard turnaround time is 24 to 48 hours for normal pickup orders. We also offer an Express 3-Hour Service for rush wash, dry, and fold orders.'
  },
  {
    q: 'How does pickup and delivery work?',
    a: 'After you schedule a booking through this app, our logistics partner will visit your address at the selected date and time to collect your clothes. Once cleaned, dried, and folded, we deliver them back to your door.'
  },
  {
    q: 'Which areas do you service?',
    a: 'In Canada, we currently service Mississauga, Ontario. In India, we service Pushkar and Jaipur, Rajasthan. Select the correct branch in the Booking tab to view local addresses.'
  }
];

export default function ContactScreen() {
  const [openFaqIndex, setOpenFaqIndex] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleFaq = (index) => {
    if (openFaqIndex === index) {
      setOpenFaqIndex(null);
    } else {
      setOpenFaqIndex(index);
    }
  };

  const handlePhoneCall = (number) => {
    Linking.openURL(`tel:${number}`).catch(() => {
      Alert.alert('Error', 'Unable to initiate call. Your device may not support direct dialing.');
    });
  };

  const handleSendEmail = (email) => {
    Linking.openURL(`mailto:${email}?subject=LaundryForAll Inquiry`).catch(() => {
      Alert.alert('Error', 'Unable to open your email client.');
    });
  };

  const handleContactSubmit = async () => {
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      Alert.alert('Required Fields', 'Please fill in Name, Email, and Message.');
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        _subject: '✉️ New Contact Message - LaundryForAll',
        Name: formData.name,
        Email: formData.email,
        Phone: formData.phone || 'Not provided',
        Message: formData.message,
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
        setFormData({ name: '', email: '', phone: '', message: '' });
        Alert.alert('Message Sent', 'Thank you for reaching out. We will get back to you shortly.');
      } else {
        Alert.alert('Submission Failed', 'Something went wrong. Please check your internet connection.');
      }
    } catch (err) {
      console.error('Contact form submission error:', err);
      Alert.alert('Connection Error', 'Could not connect to servers. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Contact Cards */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Get in Touch</Text>
        <Text style={styles.sectionSubtitle}>Quick links to call, email, or find our physical branches</Text>

        {/* Canada Card */}
        <View style={styles.contactCard}>
          <Text style={styles.cardHeader}>🇨🇦 Canada Branch (Mississauga)</Text>
          
          <TouchableOpacity style={styles.infoRow} onPress={() => handlePhoneCall('+15197746608')} activeOpacity={0.6}>
            <Phone color="#1aa6b3" size={16} />
            <Text style={styles.infoValue}>+1 (519) 774-6608</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.infoRow} onPress={() => handleSendEmail('laundryforalllfa@gmail.com')} activeOpacity={0.6}>
            <Mail color="#1aa6b3" size={16} />
            <Text style={styles.infoValue}>laundryforalllfa@gmail.com</Text>
          </TouchableOpacity>

          <View style={[styles.infoRow, { alignItems: 'flex-start' }]}>
            <MapPin color="#1aa6b3" size={16} style={{ marginTop: 2 }} />
            <Text style={styles.infoValueText}>2585 Skymark Ave, Mississauga, Ontario</Text>
          </View>
        </View>

        {/* India Card */}
        <View style={styles.contactCard}>
          <Text style={styles.cardHeader}>🇮🇳 India Branch (Pushkar/Jaipur)</Text>
          
          <TouchableOpacity style={styles.infoRow} onPress={() => handlePhoneCall('+917014638562')} activeOpacity={0.6}>
            <Phone color="#1aa6b3" size={16} />
            <Text style={styles.infoValue}>+91-7014638562</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.infoRow} onPress={() => handleSendEmail('laundryforalllfa@gmail.com')} activeOpacity={0.6}>
            <Mail color="#1aa6b3" size={16} />
            <Text style={styles.infoValue}>laundryforalllfa@gmail.com</Text>
          </TouchableOpacity>

          <View style={[styles.infoRow, { alignItems: 'flex-start' }]}>
            <MapPin color="#1aa6b3" size={16} style={{ marginTop: 2 }} />
            <Text style={styles.infoValueText}>Under Hotel Masterinn, Jamni Kund Road, Pushkar, Rajasthan - 305022</Text>
          </View>
        </View>
      </View>

      {/* Accordion FAQ */}
      <View style={[styles.section, styles.greyBg]}>
        <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
        <Text style={styles.sectionSubtitle}>Everything you need to know about our services and policies</Text>

        <View style={styles.faqList}>
          {FAQS.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <View key={index} style={styles.faqItem}>
                <TouchableOpacity
                  style={styles.faqTrigger}
                  onPress={() => toggleFaq(index)}
                  activeOpacity={0.6}
                >
                  <Text style={styles.faqQuestion}>{faq.q}</Text>
                  {isOpen ? <ChevronUp color="#158993" size={18} /> : <ChevronDown color="#757575" size={18} />}
                </TouchableOpacity>

                {isOpen && (
                  <View style={styles.faqAnswerContainer}>
                    <Text style={styles.faqAnswer}>{faq.a}</Text>
                  </View>
                )}
              </View>
            );
          })}
        </View>
      </View>

      {/* Message Form */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Send Us a Message</Text>
        <Text style={styles.sectionSubtitle}>Have questions or suggestions? Drop us a note below</Text>

        <View style={styles.formCard}>
          <TextInput
            style={styles.textInput}
            placeholder="Your Name *"
            value={formData.name}
            onChangeText={(text) => setFormData(prev => ({ ...prev, name: text }))}
            placeholderTextColor="#9e9e9e"
          />

          <TextInput
            style={styles.textInput}
            placeholder="Email Address *"
            value={formData.email}
            onChangeText={(text) => setFormData(prev => ({ ...prev, email: text }))}
            keyboardType="email-address"
            autoCapitalize="none"
            placeholderTextColor="#9e9e9e"
          />

          <TextInput
            style={styles.textInput}
            placeholder="Phone Number (Optional)"
            value={formData.phone}
            onChangeText={(text) => setFormData(prev => ({ ...prev, phone: text }))}
            keyboardType="phone-pad"
            placeholderTextColor="#9e9e9e"
          />

          <TextInput
            style={[styles.textInput, styles.textArea]}
            placeholder="Message *"
            value={formData.message}
            onChangeText={(text) => setFormData(prev => ({ ...prev, message: text }))}
            placeholderTextColor="#9e9e9e"
            multiline
            numberOfLines={4}
          />

          <AnimatedButton
            style={styles.btnSubmit}
            onPress={handleContactSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <View style={styles.submitBtnContent}>
                <Send color="#ffffff" size={16} />
                <Text style={styles.btnSubmitText}>Send Message</Text>
              </View>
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
    color: '#333333',
    marginBottom: 6,
    textAlign: 'center',
  },
  sectionSubtitle: {
    fontSize: 13,
    color: '#757575',
    textAlign: 'center',
    marginBottom: 24,
  },
  contactCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#edf2f2',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 3,
    elevation: 2,
  },
  cardHeader: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    gap: 10,
  },
  infoValue: {
    fontSize: 14,
    color: '#158993',
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  infoValueText: {
    fontSize: 13,
    color: '#555555',
    flex: 1,
    lineHeight: 18,
  },
  faqList: {
    gap: 12,
  },
  faqItem: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    overflow: 'hidden',
  },
  faqTrigger: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    gap: 10,
  },
  faqQuestion: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333333',
    flex: 1,
  },
  faqAnswerContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderTopWidth: 0.5,
    borderTopColor: '#f1f5f9',
    paddingTop: 12,
  },
  faqAnswer: {
    fontSize: 13,
    color: '#555555',
    lineHeight: 18,
  },
  formCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    paddingHorizontal: 14,
    marginBottom: 12,
    height: 48,
    fontSize: 14,
    color: '#333333',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
    paddingVertical: 12,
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
  submitBtnContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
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
