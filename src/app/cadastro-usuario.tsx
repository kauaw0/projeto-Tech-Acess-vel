
import { router } from 'expo-router';
import { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export default function CadastroUsuario() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [mensagem, setMensagem] = useState('');

  function cadastrar() {
    setMensagem('');

    if (!nome.trim() || !email.trim() || !senha || !confirmarSenha) {
      setMensagem('Preencha todos os campos.');
      return;
    }

    if (!email.includes('@') || !email.includes('.')) {
      setMensagem('Digite um e-mail válido.');
      return;
    }

    if (senha !== confirmarSenha) {
      setMensagem('As senhas não coincidem.');
      return;
    }

    setMensagem('Conta criada com sucesso!');
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.conteudo}>
        <Text style={styles.logo}>
          Tech<Text style={styles.blue}>Acessível</Text>
        </Text>

        <Text style={styles.titulo}>
          Criar conta
        </Text>

        <Text style={styles.subtitulo}>
          Cadastre-se para começar
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Nome completo"
          placeholderTextColor="#999"
          value={nome}
          onChangeText={setNome}
        />

        <TextInput
          style={styles.input}
          placeholder="E-mail"
          placeholderTextColor="#999"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          style={styles.input}
          placeholder="Senha"
          placeholderTextColor="#999"
          secureTextEntry
          value={senha}
          onChangeText={setSenha}
        />

        <TextInput
          style={styles.input}
          placeholder="Confirmar senha"
          placeholderTextColor="#999"
          secureTextEntry
          value={confirmarSenha}
          onChangeText={setConfirmarSenha}
        />

        <TouchableOpacity
          style={styles.botao}
          onPress={cadastrar}
        >
          <Text style={styles.textoBotao}>
            Criar conta
          </Text>
        </TouchableOpacity>

        {mensagem !== '' && (
          <Text style={styles.mensagem}>
            {mensagem}
          </Text>
        )}

        {mensagem === 'Conta criada com sucesso!' && (
          <TouchableOpacity
            style={styles.botaoVoltar}
            onPress={() =>
              router.replace({
                pathname: '/',
                params: { nome: nome.trim() },
              })
            }
          >
            <Text style={styles.textoBotao}>
              Voltar para o início
            </Text>
          </TouchableOpacity>
        )}

        {mensagem !== 'Conta criada com sucesso!' && (
          <TouchableOpacity
            style={styles.voltar}
            onPress={() => router.replace('/')}
          >
            <Text style={styles.textoVoltar}>
              Voltar
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#101010',
    justifyContent: 'center',
  },

  conteudo: {
    padding: 25,
  },

  logo: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 40,
  },

  blue: {
    color: '#006be6',
  },

  titulo: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  subtitulo: {
    color: '#AAAAAA',
    fontSize: 15,
    marginBottom: 25,
  },

  input: {
    backgroundColor: '#202020',
    color: '#FFFFFF',
    padding: 16,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#333333',
  },

  botao: {
    backgroundColor: '#006be6',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },

  botaoVoltar: {
    backgroundColor: '#006be6',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 15,
  },

  textoBotao: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },

  mensagem: {
    color: '#FFFFFF',
    textAlign: 'center',
    marginTop: 20,
    fontSize: 15,
  },

  voltar: {
    alignItems: 'center',
    marginTop: 20,
    padding: 12,
  },

  textoVoltar: {
    color: '#006be6',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
