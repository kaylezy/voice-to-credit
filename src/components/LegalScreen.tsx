import React from "react";
import { Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { SUPPORT_EMAIL, type Block, type LegalDoc } from "@/content/legal";

function renderBlock(block: Block, key: string) {
  if ("p" in block) {
    return (
      <Text key={key} style={styles.paragraph}>
        {block.p}
      </Text>
    );
  }
  if ("sub" in block) {
    return (
      <Text key={key} style={styles.subHeading}>
        {block.sub}
      </Text>
    );
  }
  if ("list" in block) {
    return (
      <View key={key} style={styles.listWrap}>
        {block.list.map((item, i) => (
          <View key={i} style={styles.listRow}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.listText}>{item}</Text>
          </View>
        ))}
      </View>
    );
  }
  return (
    <View key={key} style={styles.listWrap}>
      {block.steps.map((item, i) => (
        <View key={i} style={styles.listRow}>
          <Text style={styles.stepNumber}>{i + 1}.</Text>
          <Text style={styles.listText}>{item}</Text>
        </View>
      ))}
    </View>
  );
}

export default function LegalScreen({ doc, footer }: { doc: LegalDoc; footer?: React.ReactNode }) {
  const router = useRouter();

  const emailUs = () => {
    Linking.openURL(`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("TradePadi - " + doc.title)}`).catch(() => {});
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} color="#0b4f8c" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{doc.title}</Text>
        {doc.updated ? <Text style={styles.updated}>{doc.updated}</Text> : null}

        {doc.intro ? (
          <View style={styles.introBox}>
            <Text style={styles.introText}>{doc.intro}</Text>
          </View>
        ) : null}

        {doc.sections.map((section, si) => (
          <View key={si} style={styles.card}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            {section.blocks.map((block, bi) => renderBlock(block, `${si}-${bi}`))}
          </View>
        ))}

        {doc.showContact ? (
          <TouchableOpacity style={styles.contactBtn} onPress={emailUs}>
            <Ionicons name="mail-outline" size={18} color="#ffffff" style={{ marginRight: 8 }} />
            <Text style={styles.contactText}>Email TradePadi Support</Text>
          </TouchableOpacity>
        ) : null}
      </ScrollView>
      {footer}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa" },
  scrollContainer: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 90 },
  backButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: "#ffffff", justifyContent: "center", alignItems: "center", borderWidth: 1, borderColor: "#e5e7eb", marginBottom: 10 },
  headerTitle: { fontSize: 20, fontWeight: "800", color: "#0b4f8c", marginBottom: 4 },
  updated: { fontSize: 12, color: "#6b7280", marginBottom: 14 },
  introBox: { backgroundColor: "#ccfbf1", borderRadius: 16, padding: 14, marginBottom: 14 },
  introText: { fontSize: 13, color: "#115e59", lineHeight: 19 },
  card: { backgroundColor: "#ffffff", borderRadius: 20, padding: 16, borderWidth: 1, borderColor: "#e5e7eb", marginBottom: 12 },
  sectionTitle: { fontSize: 15, fontWeight: "800", color: "#0b4f8c", marginBottom: 8 },
  subHeading: { fontSize: 13, fontWeight: "700", color: "#1f2937", marginTop: 6, marginBottom: 4 },
  paragraph: { fontSize: 13, color: "#374151", lineHeight: 20, marginBottom: 8 },
  listWrap: { marginBottom: 8 },
  listRow: { flexDirection: "row", marginBottom: 4 },
  bullet: { width: 16, fontSize: 13, color: "#0b4f8c", lineHeight: 20 },
  stepNumber: { width: 22, fontSize: 13, fontWeight: "700", color: "#0b4f8c", lineHeight: 20 },
  listText: { flex: 1, fontSize: 13, color: "#374151", lineHeight: 20 },
  contactBtn: { flexDirection: "row", backgroundColor: "#0b4f8c", height: 48, borderRadius: 24, justifyContent: "center", alignItems: "center", marginTop: 6 },
  contactText: { color: "#ffffff", fontSize: 15, fontWeight: "700" },
});