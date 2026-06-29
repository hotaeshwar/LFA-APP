import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Check, CheckCircle2, ChevronRight, Coins, Globe, Info, Package, Sparkles } from 'lucide-react-native';
import { IMAGES } from '../assets';
import AnimatedButton from '../components/AnimatedButton';

const { width } = Dimensions.get('window');

const STEAM_IRON_CAD = [
  { name: 'Shirt', price: 0.89 }, { name: 'T-Shirt', price: 0.89 },
  { name: 'Formal Trousers / Pants', price: 0.49 }, { name: 'Combo - Shirt and Pant', price: 1.79 },
  { name: 'Blazer / Coat - Short', price: 2.19 }, { name: 'Blazer / Coat - Long', price: 3.39 },
  { name: 'Suit 2 Pc', price: 2.99 }, { name: 'Suit 3 Pc', price: 3.39 },
  { name: 'Dhoti / Lungi (Silk)', price: 0.99 }, { name: 'Hats', price: 0.99 },
];

const STEAM_IRON_INR = [
  { name: 'Shirt', price: 45 }, { name: 'T-Shirt', price: 45 },
  { name: 'Formal Trousers / Pants', price: 25 }, { name: 'Combo - Shirt and Pant', price: 89 },
  { name: 'Blazer / Coat - Short', price: 109 }, { name: 'Blazer / Coat - Long', price: 169 },
  { name: 'Suit 2 Pc', price: 149 }, { name: 'Suit 3 Pc', price: 169 },
  { name: 'Dhoti / Lungi', price: 49 }, { name: 'Hats', price: 49 },
];

const DRY_CLEAN_CAD = [
  { name: 'Shirt', price: 1.79 }, { name: 'T-Shirt', price: 1.89 },
  { name: 'Blazer / Coat - Long', price: 6.79 }, { name: 'Suit 2 Pc', price: 5.99 },
  { name: 'Suit 3 Pc', price: 7.59 }, { name: 'Belt', price: 0.99 },
];

const DRY_CLEAN_INR = [
  { name: 'Shirt', price: 89 }, { name: 'T-Shirt', price: 93 },
  { name: 'Blazer / Coat - Long', price: 339 }, { name: 'Suit 2 Pc', price: 299 },
  { name: 'Suit 3 Pc', price: 379 }, { name: 'Belt', price: 50 },
];

const GENERAL_RATES = {
  CAD: {
    symbol: '$',
    perKilo: '27.50',
    minOrder: '60.00',
    singleBedding: '26.00',
    doubleBedding: '39.00',
    pickup: 'Free over $60.00',
  },
  INR: {
    symbol: '₹',
    perKilo: '100',
    minOrder: '480',
    singleBedding: '200',
    doubleBedding: '350',
    pickup: 'Free over ₹480',
  }
};

export default function ServicesScreen({ onSelectService }) {
  const [activeSubTab, setActiveSubTab] = useState('services'); // 'services' or 'pricing'
  const [currency, setCurrency] = useState('INR'); // 'INR' or 'CAD'

  const coreServices = [
    {
      id: 'wash-fold',
      title: 'Wash, Dry & Fold',
      subtitle: '3-Hour Express Available',
      desc: 'Our core service: we wash your garments in separate loads, machine dry them, and fold them neatly so they are ready for the wardrobe.',
      features: ['Separate customer loads', 'Eco-friendly premium detergents', 'Machine drying', 'Expert folding & packing'],
      image: IMAGES.washFold,
      price: currency === 'INR' ? 'Starting at ₹100/Kg' : 'Starting at $27.50/Bag'
    },
    {
      id: 'steam-iron',
      title: 'Steam Ironing',
      subtitle: 'Crisp & Wrinkle-Free Pressing',
      desc: 'High-grade steam pressing to give your shirts, trousers, suits, and dresses a crisp, professional finish using imported ironers.',
      features: ['Italian-grade steam pressers', 'Wrinkle-free premium finish', 'Perfect creases', 'Hanger packing option'],
      image: IMAGES.steamIron,
      price: currency === 'INR' ? 'Starting at ₹25/item' : 'Starting at $0.49/item'
    },
    {
      id: 'dry-clean',
      title: 'Dry Cleaning',
      subtitle: 'Delicate Fabric Treatment',
      desc: 'Specialized dry cleaning for designer wear, silk, wool, leather jackets, suits, and premium wedding wear requiring gentle processing.',
      features: ['Delicate fabric experts', 'Advanced stain spotting', 'High garment inspection standard', 'Protective cover delivery'],
      image: IMAGES.dryClean,
      price: currency === 'INR' ? 'Starting at ₹89/item' : 'Starting at $0.99/item'
    },
    {
      id: 'premium-care',
      title: 'Premium Laundry Care',
      subtitle: 'Premium Garment Attention',
      desc: 'Extra attention for luxury brands and delicate fabrics. Includes fabric softener treatment, stain inspection, and deluxe packaging.',
      features: ['Fabric softener treatment', 'Intense stain inspection', 'Hanger delivery option', 'Gentle air-dry option'],
      image: IMAGES.premiumCare,
      price: currency === 'INR' ? 'Starting at ₹500' : 'Starting at $25.00'
    },
  ];

  const rates = GENERAL_RATES[currency];
  const curSymbol = rates.symbol;
  const steamIronList = currency === 'INR' ? STEAM_IRON_INR : STEAM_IRON_CAD;
  const dryCleanList = currency === 'INR' ? DRY_CLEAN_INR : DRY_CLEAN_CAD;

  return (
    <View style={styles.container}>
      {/* Top Header Controls */}
      <View style={styles.topControls}>
        {/* Sub Tabs */}
        <View style={styles.tabBar}>
          <TouchableOpacity
            style={[styles.tabButton, activeSubTab === 'services' && styles.activeTabButton]}
            onPress={() => setActiveSubTab('services')}
            activeOpacity={0.6}
          >
            <Text style={[styles.tabButtonText, activeSubTab === 'services' && styles.activeTabButtonText]}>
              Our Services
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tabButton, activeSubTab === 'pricing' && styles.activeTabButton]}
            onPress={() => setActiveSubTab('pricing')}
            activeOpacity={0.6}
          >
            <Text style={[styles.tabButtonText, activeSubTab === 'pricing' && styles.activeTabButtonText]}>
              Price Sheets
            </Text>
          </TouchableOpacity>
        </View>

        {/* Currency Toggle */}
        <View style={styles.currencyToggle}>
          <Globe color="#158993" size={16} />
          <TouchableOpacity
            style={[styles.currencyBtn, currency === 'INR' && styles.activeCurrencyBtn]}
            onPress={() => setCurrency('INR')}
            activeOpacity={0.6}
          >
            <Text style={[styles.currencyText, currency === 'INR' && styles.activeCurrencyText]}>🇮🇳 INR</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.currencyBtn, currency === 'CAD' && styles.activeCurrencyBtn]}
            onPress={() => setCurrency('CAD')}
            activeOpacity={0.6}
          >
            <Text style={[styles.currencyText, currency === 'CAD' && styles.activeCurrencyText]}>🇨🇦 CAD</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollView}>
        {activeSubTab === 'services' ? (
          <View style={styles.contentSection}>
            {/* Services Cards */}
            {coreServices.map((service) => (
              <View key={service.id} style={styles.serviceCard}>
                <View style={styles.cardHeader}>
                  <Image source={service.image} style={styles.serviceImage} resizeMode="contain" />
                  <View style={styles.cardHeaderDetails}>
                    <Text style={styles.serviceTitle}>{service.title}</Text>
                    <Text style={styles.serviceSubtitle}>{service.subtitle}</Text>
                    <View style={styles.priceTag}>
                      <Text style={styles.priceTagText}>{service.price}</Text>
                    </View>
                  </View>
                </View>
                <Text style={styles.serviceDesc}>{service.desc}</Text>
                
                <View style={styles.featuresRow}>
                  {service.features.map((feat, index) => (
                    <View key={index} style={styles.featureItem}>
                      <CheckCircle2 color="#1aa6b3" size={14} />
                      <Text style={styles.featureText}>{feat}</Text>
                    </View>
                  ))}
                </View>

                <AnimatedButton
                  style={styles.bookThisBtn}
                  onPress={() => onSelectService(service.id)}
                >
                  <Text style={styles.bookThisText}>Book This Service</Text>
                  <ChevronRight color="#ffffff" size={16} />
                </AnimatedButton>
              </View>
            ))}

            {/* Extra Services Banner */}
            <View style={styles.extraServices}>
              <Text style={styles.extraTitle}>Additional Services We Offer</Text>
              
              <View style={styles.extraCard}>
                <Image source={IMAGES.shoeCleaning} style={styles.extraIcon} />
                <View style={styles.extraInfo}>
                  <Text style={styles.extraItemName}>Shoe Cleaning & Revival</Text>
                  <Text style={styles.extraItemDesc}>Specialized cleaning, polishing, and restoration for leather, suede, and sneakers.</Text>
                </View>
              </View>

              <View style={styles.extraCard}>
                <Image source={IMAGES.pillow} style={styles.extraIcon} />
                <View style={styles.extraInfo}>
                  <Text style={styles.extraItemName}>Comforters, Blankets & Curtains</Text>
                  <Text style={styles.extraItemDesc}>Deep antimicrobial wash and drying for large sheets, heavy comforters, and blankets.</Text>
                </View>
              </View>
            </View>
          </View>
        ) : (
          <View style={styles.contentSection}>
            {/* General Per-Kilo Rates */}
            <View style={styles.rateHighlightCard}>
              <LinearGradient
                colors={['#1aa6b3', '#158993']}
                style={styles.rateHighlightGrad}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <View style={styles.rateMainRow}>
                  <View>
                    <Text style={styles.rateHeadline}>Wash, Dry & Fold</Text>
                    <Text style={styles.rateSubHeadline}>Affordable Flat Rates</Text>
                  </View>
                  <View style={styles.priceContainer}>
                    <Text style={styles.priceAmount}>{curSymbol}{rates.perKilo}</Text>
                    <Text style={styles.priceUnit}>{currency === 'INR' ? '/ Kg' : '/ Bag'}</Text>
                  </View>
                </View>

                <View style={styles.divider} />

                <View style={styles.rateDetailsGrid}>
                  <View style={styles.rateDetailCol}>
                    <Text style={styles.rateDetailLabel}>Minimum Order</Text>
                    <Text style={styles.rateDetailValue}>{curSymbol}{rates.minOrder}</Text>
                  </View>
                  <View style={styles.rateDetailCol}>
                    <Text style={styles.rateDetailLabel}>Single Bedding</Text>
                    <Text style={styles.rateDetailValue}>{curSymbol}{rates.singleBedding}</Text>
                  </View>
                  <View style={styles.rateDetailCol}>
                    <Text style={styles.rateDetailLabel}>Double Bedding</Text>
                    <Text style={styles.rateDetailValue}>{curSymbol}{rates.doubleBedding}</Text>
                  </View>
                </View>
                
                <View style={styles.pickupTip}>
                  <Info color="#e0f2f1" size={14} />
                  <Text style={styles.pickupText}>Pickup & Delivery: {rates.pickup}</Text>
                </View>
              </LinearGradient>
            </View>

            {/* Steam Iron Prices */}
            <View style={styles.tableCard}>
              <View style={styles.tableHeader}>
                <Coins color="#158993" size={18} />
                <Text style={styles.tableTitle}>Steam Ironing Rate Sheet</Text>
              </View>
              {steamIronList.map((item, i) => (
                <View key={i} style={[styles.tableRow, i % 2 === 1 && styles.tableRowAlt]}>
                  <Text style={styles.tableCellName}>{item.name}</Text>
                  <Text style={styles.tableCellPrice}>
                    {curSymbol}{item.price.toFixed(currency === 'INR' ? 0 : 2)}
                  </Text>
                </View>
              ))}
            </View>

            {/* Dry Clean Prices */}
            <View style={styles.tableCard}>
              <View style={styles.tableHeader}>
                <Sparkles color="#158993" size={18} />
                <Text style={styles.tableTitle}>Dry Cleaning Rate Sheet</Text>
              </View>
              {dryCleanList.map((item, i) => (
                <View key={i} style={[styles.tableRow, i % 2 === 1 && styles.tableRowAlt]}>
                  <Text style={styles.tableCellName}>{item.name}</Text>
                  <Text style={styles.tableCellPrice}>
                    {curSymbol}{item.price.toFixed(currency === 'INR' ? 0 : 2)}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        )}
        <View style={styles.footerSpacing} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f8f8',
  },
  topControls: {
    backgroundColor: '#ffffff',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderColor: '#e8f0f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 3,
    zIndex: 10,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#f0f4f4',
    borderRadius: 25,
    padding: 4,
    marginBottom: 10,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 22,
  },
  activeTabButton: {
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  tabButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#757575',
  },
  activeTabButtonText: {
    color: '#158993',
    fontWeight: 'bold',
  },
  currencyToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 8,
  },
  currencyBtn: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0f2f1',
  },
  activeCurrencyBtn: {
    backgroundColor: '#e0f2f1',
    borderColor: '#1aa6b3',
  },
  currencyText: {
    fontSize: 11,
    color: '#757575',
    fontWeight: '500',
  },
  activeCurrencyText: {
    color: '#158993',
    fontWeight: 'bold',
  },
  scrollView: {
    flex: 1,
  },
  contentSection: {
    padding: 16,
  },
  serviceCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#eef3f3',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  serviceImage: {
    width: 65,
    height: 65,
    backgroundColor: '#f5fafb',
    borderRadius: 12,
    padding: 6,
  },
  cardHeaderDetails: {
    flex: 1,
    marginLeft: 14,
  },
  serviceTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#333333',
  },
  serviceSubtitle: {
    fontSize: 12,
    color: '#1aa6b3',
    fontWeight: '600',
    marginTop: 2,
  },
  priceTag: {
    alignSelf: 'flex-start',
    backgroundColor: '#e0f2f1',
    borderRadius: 6,
    paddingVertical: 3,
    paddingHorizontal: 8,
    marginTop: 6,
  },
  priceTagText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#158993',
  },
  serviceDesc: {
    fontSize: 13,
    color: '#666666',
    lineHeight: 18,
    marginBottom: 16,
  },
  featuresRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 18,
    gap: 8,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '48%',
    gap: 6,
  },
  featureText: {
    fontSize: 12,
    color: '#555555',
  },
  bookThisBtn: {
    flexDirection: 'row',
    backgroundColor: '#1aa6b3',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  bookThisText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  extraServices: {
    marginTop: 10,
    marginBottom: 20,
  },
  extraTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 12,
    paddingLeft: 4,
  },
  extraCard: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 14,
    marginBottom: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eef3f3',
  },
  extraIcon: {
    width: 45,
    height: 45,
    marginRight: 14,
  },
  extraInfo: {
    flex: 1,
  },
  extraItemName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 2,
  },
  extraItemDesc: {
    fontSize: 12,
    color: '#666666',
    lineHeight: 16,
  },
  rateHighlightCard: {
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  rateHighlightGrad: {
    padding: 20,
  },
  rateMainRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rateHeadline: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  rateSubHeadline: {
    fontSize: 12,
    color: '#e0f2f1',
    marginTop: 2,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  priceAmount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  priceUnit: {
    fontSize: 14,
    color: '#e0f2f1',
    fontWeight: '500',
    marginBottom: 6,
    marginLeft: 2,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    marginVertical: 16,
  },
  rateDetailsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  rateDetailCol: {
    alignItems: 'center',
    flex: 1,
  },
  rateDetailLabel: {
    fontSize: 11,
    color: '#e0f2f1',
    marginBottom: 4,
  },
  rateDetailValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  pickupTip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginTop: 16,
    gap: 6,
  },
  pickupText: {
    fontSize: 11,
    color: '#ffffff',
    fontWeight: '500',
  },
  tableCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#eef3f3',
  },
  tableHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    gap: 8,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  tableTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333333',
  },
  tableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  tableRowAlt: {
    backgroundColor: '#fafcfc',
  },
  tableCellName: {
    fontSize: 13,
    color: '#444444',
  },
  tableCellPrice: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#158993',
  },
  footerSpacing: {
    height: 60,
  },
});
