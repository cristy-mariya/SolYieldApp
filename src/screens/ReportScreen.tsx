import React, { useState } from 'react';
import {
  View, Text, StyleSheet,
  TouchableOpacity, ScrollView, ActivityIndicator
} from 'react-native';
import { BarChart, PieChart } from 'react-native-gifted-charts';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import * as FileSystem from 'expo-file-system/legacy';
import { chartData, performanceData } from '../data/dummyData';

export default function ReportScreen() {
  const [loading, setLoading] = useState(false);

  // Prepare bar chart data from chartData
  const barData = chartData.flatMap(month =>
    month.days.map(day => ({
      value: day.energyGeneratedkWh,
      label: new Date(day.date).getDate().toString(),
      frontColor: '#F59E0B',
    }))
  );

  // Prepare pie chart data from performanceData
  const pieData = [
    { value: performanceData.overPerformingDays, color: '#6EE7B7', text: 'Over' },
    { value: performanceData.normalDays, color: '#F59E0B', text: 'Normal' },
    { value: performanceData.underPerformingDays, color: '#F87171', text: 'Under' },
    { value: performanceData.daysNoData, color: '#6B7280', text: 'No Data' },
    { value: performanceData.zeroEnergyDays, color: '#1F2937', text: 'Zero' },
  ];

  const generatePDF = async () => {
    setLoading(true);
    try {
      const html = `
        <html>
          <head>
            <style>
              body { font-family: Arial; padding: 20px; background: #fff; }
              h1 { color: #F59E0B; }
              h2 { color: #374151; margin-top: 24px; }
              table { width: 100%; border-collapse: collapse; margin-top: 12px; }
              th { background: #F59E0B; color: white; padding: 8px; }
              td { border: 1px solid #ddd; padding: 8px; text-align: center; }
              .summary { background: #F3F4F6; padding: 16px; border-radius: 8px; margin-top: 16px; }
              .stat { display: inline-block; margin: 8px 16px; }
              .stat-value { font-size: 24px; font-weight: bold; color: #F59E0B; }
              .stat-label { font-size: 12px; color: #6B7280; }
            </style>
          </head>
          <body>
            <h1>☀️ SolYield Visit Report</h1>
            <p>Tech Name: Arjun | Generated: ${new Date().toLocaleDateString()}</p>

            <h2>📊 Daily Energy Generation</h2>
            <table>
              <tr>
                <th>Date</th>
                <th>Energy (kWh)</th>
              </tr>
              ${chartData.flatMap(month =>
                month.days.map(day => `
                  <tr>
                    <td>${new Date(day.date).toLocaleDateString()}</td>
                    <td>${day.energyGeneratedkWh}</td>
                  </tr>
                `)
              ).join('')}
            </table>

            <h2>🥧 Performance Breakdown</h2>
            <div class="summary">
              <div class="stat">
                <div class="stat-value">${performanceData.overPerformingDays}</div>
                <div class="stat-label">Over Performing</div>
              </div>
              <div class="stat">
                <div class="stat-value">${performanceData.normalDays}</div>
                <div class="stat-label">Normal Days</div>
              </div>
              <div class="stat">
                <div class="stat-value">${performanceData.underPerformingDays}</div>
                <div class="stat-label">Under Performing</div>
              </div>
              <div class="stat">
                <div class="stat-value">${performanceData.daysNoData}</div>
                <div class="stat-label">No Data Days</div>
              </div>
              <div class="stat">
                <div class="stat-value">${performanceData.zeroEnergyDays}</div>
                <div class="stat-label">Zero Energy Days</div>
              </div>
            </div>
          </body>
        </html>
      `;

    const { uri } = await Print.printToFileAsync({ html });
    const newUri = FileSystem.documentDirectory + 'SolYield_Report.pdf';
    await FileSystem.moveAsync({ from: uri, to: newUri });
    await Sharing.shareAsync(newUri, {
       mimeType: 'application/pdf',
       dialogTitle: 'Save or Share Report',
});
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>📋 The Report Card</Text>
      <Text style={styles.subHeader}>Site Performance Summary</Text>

      {/* Bar Chart */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📊 Daily Energy Generation (kWh)</Text>
        <BarChart
          data={barData}
          width={300}
          height={200}
          barWidth={22}
          spacing={12}
          roundedTop
          xAxisThickness={1}
          yAxisThickness={1}
          xAxisColor="#374151"
          yAxisColor="#374151"
          yAxisTextStyle={{ color: '#9CA3AF', fontSize: 10 }}
          xAxisLabelTextStyle={{ color: '#9CA3AF', fontSize: 10 }}
          noOfSections={5}
          maxValue={60}
        />
      </View>

      {/* Pie Chart */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🥧 Performance Breakdown</Text>
        <PieChart
          data={pieData}
          donut
          radius={90}
          innerRadius={55}
          centerLabelComponent={() => (
            <Text style={styles.pieCenter}>
              {performanceData.normalDays + performanceData.overPerformingDays} Good
            </Text>
          )}
        />
        <View style={styles.legend}>
          {pieData.map((item, index) => (
            <View key={index} style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: item.color }]} />
              <Text style={styles.legendText}>{item.text}: {item.value} days</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Generate PDF Button */}
      <TouchableOpacity
        style={styles.pdfBtn}
        onPress={generatePDF}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#111827" />
        ) : (
          <Text style={styles.pdfText}>📄 Generate & Share PDF</Text>
        )}
      </TouchableOpacity>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111827', padding: 16 },
  header: { fontSize: 28, fontWeight: 'bold', color: '#F59E0B', marginTop: 40 },
  subHeader: { fontSize: 14, color: '#9CA3AF', marginBottom: 16 },
  section: {
    backgroundColor: '#1F2937', borderRadius: 12,
    padding: 16, marginBottom: 16,
  },
  sectionTitle: { color: '#F9FAFB', fontWeight: 'bold', fontSize: 16, marginBottom: 12 },
  pieCenter: { color: '#F9FAFB', fontWeight: 'bold', fontSize: 14, textAlign: 'center' },
  legend: { marginTop: 16 },
  legendItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  legendDot: { width: 12, height: 12, borderRadius: 6, marginRight: 8 },
  legendText: { color: '#9CA3AF', fontSize: 13 },
  pdfBtn: {
    backgroundColor: '#F59E0B', padding: 16,
    borderRadius: 12, alignItems: 'center', marginBottom: 16,
  },
  pdfText: { color: '#111827', fontWeight: 'bold', fontSize: 16 },
});