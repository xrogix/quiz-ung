import { StyleSheet } from "react-native";

const casca = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  titulo: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#6200ee',
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  pergunta: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 16,
  },
  opcaoItem: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    marginVertical: 4,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  pontuacao: {
    fontSize: 16,
    fontWeight: '600',
    color: '#555555',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 16,
  },
  botaoContainer: {
    marginTop: 5,
    borderRadius: 8,
    overflow: 'hidden',
  }
});

export default casca;