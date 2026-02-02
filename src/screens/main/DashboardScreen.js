import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';

const DashboardScreen = () => {
  // डेमो डेटा (बाद में इसे Firebase से कनेक्ट करेंगे)
  const ledgers = [
    { id: '1', name: 'CP TEXTILES', purchase: 56000, payment: 10000, dues: 46000 },
    { id: '2', name: 'K.C PAL AND SONS', purchase: 0, payment: 400000, dues: -400000 },
  ];

  return (
    <View style={styles.container}>
      {/* Header Stats */}
      <View style={styles.headerCard}>
        <Text style={styles.headerTitle}>Total Payable</Text>
        <Text style={styles.totalAmount}>₹ 6,36,800</Text>
      </View>

      {/* Ledger List */}
      <FlatList
        data={ledgers}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.ledgerItem}>
            <Text style={styles.partyName}>{item.name}</Text>
            <View style={styles.row}>
              <Text style={styles.details}>P: ₹{item.purchase}</Text>
              <Text style={styles.details}>Py: ₹{item.payment}</Text>
              <Text style={[styles.dues, { color: item.dues > 0 ? '#ef4444' : '#10b981' }]}>
                Dues: ₹{item.dues}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa', padding: 15 },
  headerCard: { backgroundColor: '#4361ee', padding: 25, borderRadius: 15, marginBottom: 20 },
  headerTitle: { color: '#fff', fontSize: 14, opacity: 0.8 },
  totalAmount: { color: '#fff', fontSize: 28, fontWeight: 'bold', marginTop: 5 },
  ledgerItem: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 10, elevation: 2 },
  partyName: { fontSize: 16, fontWeight: 'bold', color: '#1e293b' },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  details: { fontSize: 12, color: '#64748b' },
  dues: { fontSize: 13, fontWeight: 'bold' }
});

export default DashboardScreen;