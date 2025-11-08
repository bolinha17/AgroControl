import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import HomeScreen from './screens/HomeScreen';
import StatsScreen from './screens/StatsScreen';
import ThemeToggle from './components/ThemeToggle';
import { COLORS } from './utils/constants';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [plantations, setPlantations] = useState([]);

  const theme = isDarkMode ? COLORS.dark : COLORS.light;

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar style={isDarkMode ? 'light' : 'dark'} />
      
      <View style={[styles.header, { backgroundColor: theme.primary }]}>
        {/* ... (Header Content - sem alteração) ... */}
        <View style={styles.headerContent}>
          <View style={styles.titleContainer}>
            <Text style={[styles.icon, { color: theme.background }]}>🌱</Text>
            <View>
              <Text style={[styles.headerTitle, { color: theme.background }]}>AgroControl</Text>
              <Text style={[styles.headerSubtitle, { color: isDarkMode ? theme.textSecondary : '#E0E0E0' }]}>
                Sistema de Gestão Agrícola
              </Text>
            </View>
          </View>
          <ThemeToggle isDark={isDarkMode} onToggle={toggleTheme} theme={theme} />
        </View>
      </View>

      {/* INÍCIO DA ALTERAÇÃO - ESTILO DE NAVEGAÇÃO */}
      <View style={[styles.tabBar, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <TouchableOpacity
          style={[
            styles.tab,
            { backgroundColor: theme.background, borderColor: theme.border },
            activeTab === 'home' && { ...styles.activeTab, backgroundColor: theme.primary },
          ]}
          onPress={() => setActiveTab('home')}
        >
          <Text style={[
            styles.tabText, 
            { color: theme.textSecondary }, 
            activeTab === 'home' && styles.activeTabText
          ]}>
            Plantações
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tab,
            { backgroundColor: theme.background, borderColor: theme.border },
            activeTab === 'stats' && { ...styles.activeTab, backgroundColor: theme.primary },
          ]}
          onPress={() => setActiveTab('stats')}
        >
          <Text style={[
            styles.tabText, 
            { color: theme.textSecondary }, 
            activeTab === 'stats' && styles.activeTabText
          ]}>
            Estatísticas
          </Text>
        </TouchableOpacity>
      </View>
      {/* FIM DA ALTERAÇÃO */}

      <View style={styles.content}>
        {activeTab === 'home' ? (
          <HomeScreen theme={theme} onPlantationsUpdate={setPlantations} />
        ) : (
          <StatsScreen theme={theme} plantations={plantations} />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    fontSize: 28,
    marginRight: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  // ESTILOS DE TAB BAR ATUALIZADOS
  tabBar: {
    flexDirection: 'row',
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderBottomWidth: 1,
    gap: 10,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
  },
  activeTab: {
    borderColor: 'transparent',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
  },
  activeTabText: {
    color: '#FFFFFF', // Cor do texto da aba ativa (branco no modo claro, preto no modo escuro)
  },
  content: {
    flex: 1,
  },
});