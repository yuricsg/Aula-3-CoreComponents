import { Text, View, ScrollView, Switch, StyleSheet } from "react-native";
import { useState } from "react";
import Constants from 'expo-constants';

const NEWS_DATA = [
  { id: 1, title: "Novo Elevador Ultra-Rápido", content: "Chega ao 100º andar em 40 segundos!" },
  { id: 2, title: "Manutenção Preventiva", content: "Saiba por que a graxa é essencial." },
  { id: 3, title: "Botões Holográficos", content: "A nova tendência sem toque para hospitais." },
  { id: 4, title: "Música de Elevador", content: "Top 10 hits de Bossa Nova para subir." },
  { id: 5, title: "Cabo de Aço vs. Fibra", content: "Qual o futuro do transporte vertical?" },
  { id: 6, title: "Etiqueta no Elevador", content: "Diga 'Bom dia' ou olhe para o chão?" },
];

export default function Index() {
  const [isDarkTheme, setIsDarkTheme] = useState(false);

  // Seleciona o estilo baseado no tema
  const themeStyles = isDarkTheme ? darkStyles : lightStyles;
  const textColor = isDarkTheme ? "#FFFFFF" : "#000000";
  
  // BUG VISUAL: A cor do título está 'hardcoded' para escuro, ficando invisível no modo escuro.
  const titleColorBug = "#1c1c1c"; 

  return (
    <View style={[baseStyles.container, themeStyles.container]}>
      <View style={baseStyles.header}>
        <Text style={[baseStyles.title, { color: titleColorBug }]}>🛗 Elevador News</Text>
        <View style={baseStyles.switchContainer}>
          <Text style={[baseStyles.switchLabel, { color: textColor }]}>
            {isDarkTheme ? "🌙" : "☀️"}
          </Text>
          <Switch
            value={isDarkTheme}
            onValueChange={setIsDarkTheme}
            trackColor={{ false: "#00ff15", true: "#48ff00" }}
            thumbColor={isDarkTheme ? "#eeeef0" : "#00ff22"}
          />
        </View>
      </View>

      <ScrollView contentContainerStyle={baseStyles.scrollContent}>
        {NEWS_DATA.map((item) => (
          <View key={item.id} style={[baseStyles.card, themeStyles.card]}>
            <Text style={[baseStyles.cardTitle, { color: textColor }]}>{item.title}</Text>
            <Text style={[baseStyles.cardContent, { color: textColor }]}>{item.content}</Text>
          </View>
        ))}
        
        <View style={baseStyles.footer}>
          <Text style={[baseStyles.footerText, { color: textColor }]}>
            Versão do App: {Constants.expoConfig?.version ?? '1.0.0'}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const baseStyles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  switchContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  switchLabel: {
    marginRight: 10,
    fontSize: 18,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  card: {
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },
  cardContent: {
    fontSize: 14,
    opacity: 0.8,
  },
  footer: {
    marginTop: 20,
    alignItems: 'center',
    padding: 10
  },
  footerText: {
    fontSize: 12,
    opacity: 0.5
  },
});

const lightStyles = StyleSheet.create({
  container: {
    backgroundColor: "#f5f5f5",
  },
  card: {
    backgroundColor: "#ffffff",
  },
});

const darkStyles = StyleSheet.create({
  container: {
    backgroundColor: "#121212",
  },
  card: {
    backgroundColor: "#1e1e1e",
  },
});
