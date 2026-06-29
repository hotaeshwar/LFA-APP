import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, Image, TouchableOpacity, SafeAreaView, Platform, StatusBar, Modal, TextInput, Linking, ScrollView, Dimensions, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Home, Sparkles, Calendar, Briefcase, MessageSquare, Phone, X, Send, CheckCircle2, MessageCircle } from 'lucide-react-native';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';

// Component/Screen imports
import HomeScreen from './screens/HomeScreen';
import ServicesScreen from './screens/ServicesScreen';
import BookingScreen from './screens/BookingScreen';
import FranchiseScreen from './screens/FranchiseScreen';
import ContactScreen from './screens/ContactScreen';
import { IMAGES } from './assets';
import AnimatedButton from './components/AnimatedButton';

const { width } = Dimensions.get('window');

function FadeInView(props) {
  const [fadeAnim] = useState(new Animated.Value(0));
  const [slideAnim] = useState(new Animated.Value(25));

  useEffect(() => {
    fadeAnim.setValue(0);
    slideAnim.setValue(25);
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      })
    ]).start();
  }, [props.activeTab]);

  return (
    <Animated.View
      style={{
        flex: 1,
        opacity: fadeAnim,
        transform: [{ translateY: slideAnim }],
      }}
    >
      {props.children}
    </Animated.View>
  );
}

function TabBarItem({ icon: Icon, label, isActive, onPress, iconColor }) {
  const scaleAnim = React.useRef(new Animated.Value(isActive ? 1.15 : 1)).current;
  const opacityAnim = React.useRef(new Animated.Value(isActive ? 1 : 0.75)).current;
  const translateY = React.useRef(new Animated.Value(isActive ? -4 : 0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: isActive ? 1.15 : 1.0,
        friction: 6,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: isActive ? 1.0 : 0.75,
        duration: 180,
        useNativeDriver: true,
      }),
      Animated.spring(translateY, {
        toValue: isActive ? -4 : 0,
        friction: 6,
        tension: 40,
        useNativeDriver: true,
      })
    ]).start();
  }, [isActive]);

  return (
    <TouchableOpacity
      style={[styles.tabItem, isActive && styles.activeTabItem]}
      onPress={onPress}
      activeOpacity={0.6}
    >
      <Animated.View style={{ transform: [{ scale: scaleAnim }, { translateY }], opacity: opacityAnim, alignItems: 'center' }}>
        <Icon color={iconColor || (isActive ? '#1aa6b3' : '#64748b')} size={20} />
        <Text style={[styles.tabLabel, isActive && styles.activeTabLabel, iconColor && { color: iconColor, fontWeight: 'bold' }]}>
          {label}
        </Text>
      </Animated.View>
    </TouchableOpacity>
  );
}

export default function App() {
  const [logoScale] = useState(new Animated.Value(0.4));
  const [logoOpacity] = useState(new Animated.Value(0));
  const [textTranslateY] = useState(new Animated.Value(30));
  const [splashOpacity] = useState(new Animated.Value(1));
  const [splashVisible, setSplashVisible] = useState(true);
  const [activeTab, setActiveTab] = useState('home');
  const [preSelectedServiceId, setPreSelectedServiceId] = useState(null);
  
  // WhatsApp Chatbot States
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const supportNumber = '917014638562'; // LFA Support Number

  const quickMessages = [
    { text: 'Schedule a Pickup', emoji: '📦' },
    { text: 'View Pricing', emoji: '💰' },
    { text: 'Track My Order', emoji: '📍' },
    { text: 'Service Areas', emoji: '🗺️' }
  ];

  // Trigger splash screen animations on mount
  useEffect(() => {
    Animated.parallel([
      Animated.spring(logoScale, {
        toValue: 1.0,
        friction: 5,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(textTranslateY, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();

    // Fade out splash screen after 2.5s
    const timer = setTimeout(() => {
      Animated.timing(splashOpacity, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }).start(() => {
        setSplashVisible(false);
      });
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  const handleNavigateToBooking = (serviceId = null) => {
    setPreSelectedServiceId(serviceId);
    setActiveTab('booking');
  };

  const handleQuickMessage = (text) => {
    const encoded = encodeURIComponent(text);
    Linking.openURL(`https://wa.me/${supportNumber}?text=${encoded}`);
    setChatOpen(false);
  };

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      const encoded = encodeURIComponent(chatMessage);
      Linking.openURL(`https://wa.me/${supportNumber}?text=${encoded}`);
      setChatMessage('');
      setChatOpen(false);
    }
  };

  const handleCallSupport = () => {
    Linking.openURL(`tel:+${supportNumber}`);
    setChatOpen(false);
  };



  const renderActiveScreen = () => {
    switch (activeTab) {
      case 'home':
        return <HomeScreen onNavigateToBooking={() => handleNavigateToBooking()} />;
      case 'services':
        return (
          <ServicesScreen
            onSelectService={(serviceId) => handleNavigateToBooking(serviceId)}
          />
        );
      case 'booking':
        return (
          <BookingScreen
            preSelectedServiceId={preSelectedServiceId}
            onBookingSuccess={() => setPreSelectedServiceId(null)}
          />
        );
      case 'franchise':
        return <FranchiseScreen />;
      case 'contact':
        return <ContactScreen />;
      default:
        return <HomeScreen onNavigateToBooking={() => handleNavigateToBooking()} />;
    }
  };

  const getHeaderTitle = () => {
    switch (activeTab) {
      case 'home': return 'LaundryForAll';
      case 'services': return 'Our Services & Pricing';
      case 'booking': return 'Schedule Pickup';
      case 'franchise': return 'Franchise Partner';
      case 'contact': return 'Contact & FAQs';
      default: return 'LaundryForAll';
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ExpoStatusBar style="dark" />
      {/* Header bar */}
      <View style={styles.header}>
        {activeTab === 'home' ? (
          <Image source={IMAGES.logoAlt} style={styles.headerLogo} resizeMode="contain" />
        ) : (
          <Text style={styles.headerText}>{getHeaderTitle()}</Text>
        )}
        <View style={styles.headerRight}>
          <AnimatedButton onPress={() => setChatOpen(true)} style={styles.chatHeaderBtn}>
            <Text style={styles.chatOnlineIndicator} />
            <Text style={styles.chatHeaderBtnText}>Online</Text>
          </AnimatedButton>
        </View>
      </View>

      {/* Main Content Area */}
      <View style={styles.mainContainer}>
        <FadeInView activeTab={activeTab}>
          {renderActiveScreen()}
        </FadeInView>
      </View>


      {/* Custom Bottom Tab Bar */}
      <View style={styles.bottomTabBar}>
        <TabBarItem
          icon={Home}
          label="Home"
          isActive={activeTab === 'home'}
          onPress={() => setActiveTab('home')}
        />
        <TabBarItem
          icon={Sparkles}
          label="Services"
          isActive={activeTab === 'services'}
          onPress={() => setActiveTab('services')}
        />
        <TabBarItem
          icon={Calendar}
          label="Book"
          isActive={activeTab === 'booking'}
          onPress={() => setActiveTab('booking')}
        />
        <TabBarItem
          icon={Briefcase}
          label="Franchise"
          isActive={activeTab === 'franchise'}
          onPress={() => setActiveTab('franchise')}
        />
        <TabBarItem
          icon={MessageSquare}
          label="Contact"
          isActive={activeTab === 'contact'}
          onPress={() => setActiveTab('contact')}
        />
        <TabBarItem
          icon={MessageCircle}
          label="Support"
          isActive={false}
          onPress={() => setChatOpen(true)}
          iconColor="#25d366"
        />
      </View>

      {/* WhatsApp Chatbot Modal */}
      <Modal
        visible={chatOpen}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setChatOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.chatBox}>
            {/* Header */}
            <LinearGradient
              colors={['#25d366', '#128c7e']}
              style={styles.chatHeader}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.chatHeaderLeft}>
                <View style={styles.chatHeaderIconWrapper}>
                  <MessageCircle color="#ffffff" size={20} />
                </View>
                <View>
                  <Text style={styles.chatHeaderTitle}>LFA Support Chat</Text>
                  <Text style={styles.chatHeaderSubtitle}>Active • Replies instantly</Text>
                </View>
              </View>
              <AnimatedButton onPress={() => setChatOpen(false)} style={styles.closeBtn}>
                <X color="#ffffff" size={20} />
              </AnimatedButton>
            </LinearGradient>

            {/* Chat Body */}
            <ScrollView style={styles.chatBody} contentContainerStyle={styles.chatBodyContent}>
              <View style={styles.incomingBubble}>
                <Text style={styles.bubbleText}>
                  Hello! 👋 Welcome to LaundryForAll support. How can we help you today?
                </Text>
                <Text style={styles.bubbleTime}>Just now</Text>
              </View>

              <Text style={styles.quickLabel}>Select a quick query:</Text>
              <View style={styles.quickGrid}>
                {quickMessages.map((item, i) => (
                  <AnimatedButton
                    key={i}
                    style={styles.quickCard}
                    onPress={() => handleQuickMessage(item.text)}
                  >
                    <Text style={styles.quickEmoji}>{item.emoji}</Text>
                    <Text style={styles.quickText}>{item.text}</Text>
                  </AnimatedButton>
                ))}
              </View>
              
              <AnimatedButton style={styles.callSupportBtn} onPress={handleCallSupport}>
                <Phone color="#128c7e" size={16} />
                <Text style={styles.callSupportText}>Call Direct Support</Text>
              </AnimatedButton>
            </ScrollView>

            {/* Chat Footer */}
            <View style={styles.chatFooter}>
              <TextInput
                style={styles.chatInput}
                placeholder="Type your message..."
                placeholderTextColor="#94a3b8"
                value={chatMessage}
                onChangeText={setChatMessage}
              />
              <AnimatedButton style={styles.chatSendBtn} onPress={handleSendMessage}>
                <Send color="#ffffff" size={16} />
              </AnimatedButton>
            </View>
          </View>
        </View>
      </Modal>

      {/* Animated Splash Screen Overlay */}
      {splashVisible && (
        <Animated.View style={[styles.splashOverlayContainer, { opacity: splashOpacity }]}>
          <ExpoStatusBar style="light" />
          <LinearGradient
            colors={['#1aa6b3', '#158993', '#0e5f66']}
            style={styles.splashGrad}
          >
            <Animated.View style={[styles.splashContent, { opacity: logoOpacity, transform: [{ scale: logoScale }] }]}>
              <View style={styles.logoCard}>
                <Image source={IMAGES.logo} style={styles.splashLogo} resizeMode="contain" />
              </View>
              <Animated.Text style={[styles.splashTitle, { transform: [{ translateY: textTranslateY }] }]}>LaundryForAll</Animated.Text>
              <Animated.Text style={[styles.splashSubtitle, { transform: [{ translateY: textTranslateY }] }]}>Premium Laundry Services</Animated.Text>
              
              <View style={styles.loadingDots}>
                <View style={[styles.dot, styles.dot1]} />
                <View style={[styles.dot, styles.dot2]} />
                <View style={[styles.dot, styles.dot3]} />
              </View>
            </Animated.View>
          </LinearGradient>
        </Animated.View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  splashContainer: {
    flex: 1,
  },
  splashGrad: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  splashContent: {
    alignItems: 'center',
  },
  logoCard: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 8,
    marginBottom: 20,
  },
  splashLogo: {
    width: 140,
    height: 140,
  },
  splashTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#ffffff',
    letterSpacing: 1.5,
    marginBottom: 6,
  },
  splashSubtitle: {
    fontSize: 14,
    color: '#e0f2f1',
    fontWeight: '500',
  },
  loadingDots: {
    flexDirection: 'row',
    marginTop: 35,
    gap: 8,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#ffffff',
  },
  dot1: { opacity: 0.4 },
  dot2: { opacity: 0.7 },
  dot3: { opacity: 1.0 },
  header: {
    height: 60,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  headerLogo: {
    width: 100,
    height: 38,
  },
  headerText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#158993',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  chatHeaderBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f5f9',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 14,
  },
  chatOnlineIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#22c55e',
    marginRight: 6,
  },
  chatHeaderBtnText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#64748b',
  },
  mainContainer: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  bottomTabBar: {
    height: 64,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 8,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    height: '100%',
  },
  activeTabItem: {
    borderTopWidth: 2,
    borderTopColor: '#1aa6b3',
  },
  tabLabel: {
    fontSize: 10,
    color: '#64748b',
    marginTop: 4,
    fontWeight: '500',
  },
  activeTabLabel: {
    color: '#1aa6b3',
    fontWeight: 'bold',
  },
  floatingWhatsapp: {
    position: 'absolute',
    bottom: 80,
    right: 18,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#25d366',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 6,
    zIndex: 99,
  },
  floatingPulse: {
    position: 'absolute',
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#25d366',
    opacity: 0.4,
  },
  whatsappIcon: {
    width: 32,
    height: 32,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'flex-end',
  },
  chatBox: {
    backgroundColor: '#f0f2f5',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%',
  },
  chatHeader: {
    padding: 16,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  chatHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  chatHeaderIconWrapper: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  chatHeaderTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  chatHeaderSubtitle: {
    fontSize: 11,
    color: '#e0f2f1',
    marginTop: 2,
  },
  closeBtn: {
    padding: 4,
  },
  chatBody: {
    padding: 16,
  },
  chatBodyContent: {
    gap: 15,
    paddingBottom: 30,
  },
  incomingBubble: {
    backgroundColor: '#ffffff',
    alignSelf: 'flex-start',
    borderRadius: 14,
    padding: 12,
    maxWidth: '85%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  bubbleText: {
    fontSize: 13,
    color: '#334155',
    lineHeight: 18,
  },
  bubbleTime: {
    fontSize: 9,
    color: '#94a3b8',
    alignSelf: 'flex-end',
    marginTop: 4,
  },
  quickLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#64748b',
    marginTop: 10,
    marginBottom: 5,
  },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  quickCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    width: '47%',
  },
  quickEmoji: {
    fontSize: 14,
  },
  quickText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#475569',
  },
  callSupportBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#e6f4ea',
    borderRadius: 12,
    paddingVertical: 12,
    gap: 8,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#c6ebd1',
  },
  callSupportText: {
    color: '#128c7e',
    fontWeight: 'bold',
    fontSize: 13,
  },
  chatFooter: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
  },
  chatInput: {
    flex: 1,
    height: 40,
    backgroundColor: '#f1f5f9',
    borderRadius: 20,
    paddingHorizontal: 16,
    fontSize: 13,
    color: '#334155',
  },
  chatSendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#128c7e',
    justifyContent: 'center',
    alignItems: 'center',
  },
  splashOverlayContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    zIndex: 9999,
  },
});
