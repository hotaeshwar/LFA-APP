import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowRight, Star, Shield, Clock, Heart, Sparkles, Award } from 'lucide-react-native';
import { useVideoPlayer, VideoView } from 'expo-video';
import { IMAGES } from '../assets';
import AnimatedButton from '../components/AnimatedButton';

const { width } = Dimensions.get('window');

export default function HomeScreen({ onNavigateToBooking }) {
  const player = useVideoPlayer(IMAGES.video);

  useEffect(() => {
    player.loop = true;
    player.muted = true;
    player.play();
  }, [player]);
  const processSteps = [
    {
      title: 'Free Pickup & Collection',
      desc: 'We collect your laundry from your doorstep at your convenient time.',
      image: IMAGES.processIcon1,
    },
    {
      title: 'Premium Processing',
      desc: 'Sorted, treated, and washed using high-grade eco-certified detergents.',
      image: IMAGES.processIcon2,
    },
    {
      title: 'Super-Fast Delivery',
      desc: 'Delivered back to your doorstep, fresh, sanitized, and perfectly folded.',
      image: IMAGES.processIcon3,
    },
  ];

  const whyChooseUs = [
    { title: 'QUICK SERVICE', img: IMAGES.quickService, desc: 'On-time pickup & express delivery options' },
    { title: 'DOORSTEP PICKUP', img: IMAGES.doorstepPickup, desc: 'Completely contact-free pickup & delivery' },
    { title: 'PROFESSIONAL CARE', img: IMAGES.professionalCleaning, desc: 'Specialized stain treatment & premium washing' },
    { title: 'AFFORDABLE PRICING', img: IMAGES.affordablePricing, desc: 'Per-kilo pricing that fits your budget' },
    { title: 'GREEN CERTIFIED', img: IMAGES.greenDetergents, desc: 'Eco-friendly and dermatologically tested soaps' },
    { title: 'MODERN TECHNOLOGY', img: IMAGES.modernTechnology, desc: 'High-end washing machines and steam irons' },
    { title: 'RUSH EXPRESS', img: IMAGES.expressService, desc: '3-hour express service for urgent needs' },
    { title: '100% SANITIZED', img: IMAGES.sanitizedClothes, desc: 'Clinically sanitized and machine dried' },
  ];

  const stats = [
    { number: '5,000+', label: 'Happy Customers' },
    { number: '150k+', label: 'Clothes Processed' },
    { number: '99.9%', label: 'Satisfaction Rate' },
    { number: '24/7', label: 'Support Available' },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero Section */}
      <View style={styles.hero}>
        <VideoView
          style={styles.videoBackground}
          player={player}
          allowsFullscreen={false}
          nativeControls={false}
          contentFit="cover"
        />
        <View style={styles.heroOverlay}>
          <Image source={IMAGES.logo} style={styles.heroLogo} resizeMode="contain" />
          <Text style={styles.heroTitle}>
            We take care of your laundry so you can take care of your life.
          </Text>
          <Text style={styles.heroSubtitle}>
            Premium wash, dry-clean & steam iron services at your doorstep.
          </Text>
          
          <AnimatedButton 
            style={styles.bookButton}
            onPress={() => onNavigateToBooking()}
          >
            <Text style={styles.bookButtonText}>Book Your Pickup</Text>
            <ArrowRight color="#1aa6b3" size={20} />
          </AnimatedButton>
        </View>
      </View>

      {/* Stats Section */}
      <View style={styles.statsContainer}>
        {stats.map((stat, i) => (
          <View key={i} style={styles.statCard}>
            <Text style={styles.statNumber}>{stat.number}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>

      {/* Process Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Sparkles color="#1aa6b3" size={22} />
          <Text style={styles.sectionTitle}>How It Works</Text>
        </View>
        <Text style={styles.sectionSubtitle}>Simple 3-step process to get your clothes looking brand new</Text>
        
        <View style={styles.processList}>
          {processSteps.map((step, index) => (
            <View key={index} style={styles.processCard}>
              <View style={styles.processImageWrapper}>
                <Image source={step.image} style={styles.processIcon} resizeMode="contain" />
                <View style={styles.stepBadge}>
                  <Text style={styles.stepBadgeText}>{index + 1}</Text>
                </View>
              </View>
              <View style={styles.processContent}>
                <Text style={styles.processTitle}>{step.title}</Text>
                <Text style={styles.processDesc}>{step.desc}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Why Choose Us Section */}
      <View style={[styles.section, styles.greyBg]}>
        <View style={styles.sectionHeader}>
          <Award color="#1aa6b3" size={22} />
          <Text style={styles.sectionTitle}>Why Choose LFA?</Text>
        </View>
        <Text style={styles.sectionSubtitle}>We deliver excellence in fabric care and customer satisfaction</Text>

        <View style={styles.gridContainer}>
          {whyChooseUs.map((item, index) => (
            <View key={index} style={styles.gridCard}>
              <View style={styles.gridImageBg}>
                <Image source={item.img} style={styles.gridImage} resizeMode="contain" />
              </View>
              <Text style={styles.gridCardTitle}>{item.title}</Text>
              <Text style={styles.gridCardDesc}>{item.desc}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Brand Promis Section */}
      <View style={styles.promiseContainer}>
        <LinearGradient
          colors={['#0e5f66', '#158993']}
          style={styles.promiseCard}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text style={styles.promiseTitle}>Our Guarantee</Text>
          <Text style={styles.promiseText}>
            We handle every item with extreme care. In the unlikely event that you are not fully satisfied, we will re-clean your garments free of charge. Your trust is our biggest asset.
          </Text>
          <View style={styles.badgesRow}>
            <View style={styles.badgeItem}>
              <Shield color="#fff" size={18} />
              <Text style={styles.badgeText}>Safe & Insured</Text>
            </View>
            <View style={styles.badgeItem}>
              <Heart color="#fff" size={18} />
              <Text style={styles.badgeText}>Premium Care</Text>
            </View>
            <View style={styles.badgeItem}>
              <Clock color="#fff" size={18} />
              <Text style={styles.badgeText}>On-Time Delivery</Text>
            </View>
          </View>
        </LinearGradient>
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
  hero: {
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#0e5f66',
  },
  videoBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    alignItems: 'center',
    backgroundColor: 'rgba(14, 95, 102, 0.72)',
    paddingTop: 40,
    paddingBottom: 50,
    paddingHorizontal: 20,
    width: '100%',
  },
  heroLogo: {
    width: 140,
    height: 140,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 10,
    marginBottom: 25,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 12,
    lineHeight: 32,
  },
  heroSubtitle: {
    fontSize: 15,
    color: '#e0f2f1',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 22,
  },
  bookButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingVertical: 14,
    paddingHorizontal: 26,
    borderRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  bookButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1aa6b3',
    marginRight: 8,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 10,
    marginTop: -20,
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: '#ffffff',
    width: '46%',
    marginHorizontal: '2%',
    marginVertical: 8,
    borderRadius: 15,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#e0f2f1',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1aa6b3',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#757575',
    fontWeight: '500',
  },
  section: {
    paddingVertical: 35,
    paddingHorizontal: 20,
  },
  greyBg: {
    backgroundColor: '#f9fbfb',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0e5f66',
    marginLeft: 8,
    textAlign: 'center',
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#158993',
    textAlign: 'center',
    marginBottom: 30,
    paddingHorizontal: 15,
  },
  processList: {
    gap: 20,
  },
  processCard: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  processImageWrapper: {
    position: 'relative',
    marginRight: 16,
  },
  processIcon: {
    width: 60,
    height: 60,
  },
  stepBadge: {
    position: 'absolute',
    top: -5,
    left: -5,
    backgroundColor: '#1aa6b3',
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepBadgeText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  processContent: {
    flex: 1,
  },
  processTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0e5f66',
    marginBottom: 4,
  },
  processDesc: {
    fontSize: 13,
    color: '#134044',
    lineHeight: 18,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridCard: {
    width: '48%',
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 12,
    marginBottom: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eef2f2',
  },
  gridImageBg: {
    backgroundColor: '#e0f2f1',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  gridImage: {
    width: 30,
    height: 30,
  },
  gridCardTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#158993',
    textAlign: 'center',
    marginBottom: 4,
  },
  gridCardDesc: {
    fontSize: 11,
    color: '#134044',
    textAlign: 'center',
    lineHeight: 14,
  },
  promiseContainer: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  promiseCard: {
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
  },
  promiseTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 10,
  },
  promiseText: {
    fontSize: 14,
    color: '#e0f2f1',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 20,
  },
  badgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    width: '100%',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.15)',
    paddingTop: 16,
  },
  badgeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '600',
  },
  footerSpacing: {
    height: 60,
  },
});
