import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { Produto, useProdutos } from './_layout';

export default function ProdutosScreen() {
  const { produtos } = useProdutos();
  const { nome: usuario } = useLocalSearchParams<{ nome?: string }>();

  const [busca, setBusca] = useState('');
  const [produtoSelecionado, setProdutoSelecionado] = useState<Produto | null>(null);
  const [compraRealizada, setCompraRealizada] = useState(false);
  const [mensagem, setMensagem] = useState('');
  const [bloqueado, setBloqueado] = useState(false);
  const [nomeCompleto, setNomeCompleto] = useState('');
  const [numeroDemo, setNumeroDemo] = useState('');
  const [enderecoDemo, setEnderecoDemo] = useState('');

  const produtosFiltrados = produtos.filter((produto) =>
    `${produto.nome} ${produto.marca} ${produto.categoria}`
      .toLowerCase()
      .includes(busca.toLowerCase())
  );

  function formatarPreco(preco: number) {
    return preco.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });
  }

  function comprar(item: Produto) {
    if (!usuario || !usuario.trim()) {
      setProdutoSelecionado(item);
      setBloqueado(true);
      setMensagem('Impossível realizar a compra sem usuário');
      setCompraRealizada(false);
      return;
    }

    setProdutoSelecionado(item);
    setMensagem('');
    setBloqueado(false);
    setCompraRealizada(false);
  }

  function finalizarCompra() {
    if (!nomeCompleto.trim() || !enderecoDemo.trim() || numeroDemo.length !== 16) {
      setMensagem('Preencha os campos e informe exatamente 16 dígitos fictícios.');
      return;
    }
    setCompraRealizada(true);
    setMensagem('');
  }

  function ProdutoCard({ item }: { item: Produto }) {
    return (
      <View style={styles.card}>
        <View style={styles.icone}>
          <Text style={styles.iconeTexto}>💻</Text>
        </View>

        <View style={styles.info}>
          <Text style={styles.nome}>{item.nome}</Text>

          <Text style={styles.detalhe}>
            {item.marca} • {item.categoria}
          </Text>

          <Text style={styles.preco}>
            {formatarPreco(item.preco)}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.botaoComprar}
          onPress={() => comprar(item)}
        >
          <Text style={styles.textoComprar}>
            Comprar
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.container}
    >
      <Text style={styles.logo}>
        Tech<Text style={styles.blue}>Acessível</Text>
      </Text>

      <Text style={styles.titulo}>Equipamentos</Text>

      <Text style={styles.descricao}>
        Encontre as peças que você procura.
      </Text>

      {!produtoSelecionado && (
        <>
          <TextInput
            style={styles.busca}
            placeholder="Buscar produto, marca ou categoria..."
            placeholderTextColor="#888"
            value={busca}
            onChangeText={setBusca}
          />

          <Text style={styles.quantidade}>
            {produtosFiltrados.length} produto(s) encontrado(s)
          </Text>

          {produtosFiltrados.map((item) => (
            <ProdutoCard key={item.id} item={item} />
          ))}

          {produtosFiltrados.length === 0 && (
            <Text style={styles.vazio}>
              Nenhum produto encontrado.
            </Text>
          )}

          <TouchableOpacity
            style={styles.botao}
            onPress={() => router.push('/cadastro')}
          >
            <Text style={styles.botaoTexto}>
              + Cadastrar equipamento
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.voltar}
            onPress={() => router.replace('/')}
          >
            <Text style={styles.voltarTexto}>
              Voltar ao início
            </Text>
          </TouchableOpacity>
        </>
      )}

      {bloqueado && produtoSelecionado && (
        <View style={styles.compra}>
          <Text style={styles.mensagemBloqueio}>
            Impossível realizar a compra sem usuário
          </Text>

          <TouchableOpacity
            style={styles.botaoFinalizar}
            onPress={() => router.push('/cadastro-usuario')}
          >
            <Text style={styles.textoFinalizar}>
              Cadastrar usuário
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.voltar}
            onPress={() => {
              setProdutoSelecionado(null);
              setBloqueado(false);
              setMensagem('');
            }}
          >
            <Text style={styles.voltarTexto}>
              Voltar aos produtos
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {produtoSelecionado && !bloqueado && !compraRealizada && (
        <View style={styles.compra}>
          <Text style={styles.compraTitulo}>
            Finalizar pedido
          </Text>

          <Text style={styles.compraProduto}>
            {produtoSelecionado.nome}
          </Text>

          <Text style={styles.compraPreco}>
            {formatarPreco(produtoSelecionado.preco)}
          </Text>

          <Text style={styles.descricao}>
            Preencha os dados fictícios.
          </Text>

          <TextInput
            style={styles.campo}
            placeholder="Nome completo"
            placeholderTextColor="#888"
            value={nomeCompleto}
            onChangeText={setNomeCompleto}
          />

          <TextInput
            style={styles.campo}
            placeholder="Número do cartão (16 dígitos)"
            placeholderTextColor="#888"
            value={numeroDemo}
            onChangeText={(texto) => setNumeroDemo(texto.replace(/\D/g, '').slice(0, 16))}
            keyboardType="number-pad"
            maxLength={16}
          />

          <TextInput
            style={styles.campo}
            placeholder="Endereço"
            placeholderTextColor="#888"
            value={enderecoDemo}
            onChangeText={setEnderecoDemo}
          />

          {!!mensagem && (
            <Text style={styles.mensagem}>{mensagem}</Text>
          )}

          <TouchableOpacity
            style={styles.botaoFinalizar}
            onPress={finalizarCompra}
          >
            <Text style={styles.textoFinalizar}>
              Confirmar pedido de demonstração
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.voltar}
            onPress={() => setProdutoSelecionado(null)}
          >
            <Text style={styles.voltarTexto}>
              Voltar
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {compraRealizada && (
        <View style={styles.sucesso}>
          <Text style={styles.emojiSucesso}>✅</Text>

          <Text style={styles.tituloSucesso}>
            Pedido simulado!
          </Text>

          <Text style={styles.textoSucesso}>
            A demonstração do pedido foi concluída.
          </Text>

          <Text style={styles.produtoSucesso}>
            {produtoSelecionado?.nome}
          </Text>

          <Text style={styles.precoSucesso}>
            {formatarPreco(produtoSelecionado!.preco)}
          </Text>

          <TouchableOpacity
            style={styles.botaoVoltarSucesso}
            onPress={() => {
              setProdutoSelecionado(null);
              setCompraRealizada(false);
              setBloqueado(false);
              setMensagem('');
              setNomeCompleto('');
              setNumeroDemo('');
              setEnderecoDemo('');
            }}
          >
            <Text style={styles.textoFinalizar}>
              Voltar aos produtos
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: '#101010',
  },

  container: {
    backgroundColor: '#101010',
    padding: 22,
    paddingTop: 45,
    paddingBottom: 40,
  },

  logo: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: 'bold',
    marginBottom: 25,
  },

  blue: {
    color: '#006be6',
  },

  titulo: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
  },

  descricao: {
    color: '#AAAAAA',
    marginTop: 8,
    marginBottom: 20,
  },

  busca: {
    backgroundColor: '#222222',
    color: '#FFFFFF',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },

  quantidade: {
    color: '#AAAAAA',
    marginBottom: 15,
  },

  card: {
    flexDirection: 'row',
    backgroundColor: '#202020',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center',
  },

  icone: {
    width: 55,
    height: 55,
    backgroundColor: '#006be6',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },

  iconeTexto: {
    fontSize: 25,
  },

  info: {
    flex: 1,
  },

  nome: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },

  detalhe: {
    color: '#AAAAAA',
    marginTop: 5,
    fontSize: 12,
  },

  preco: {
    color: '#006be6',
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 8,
  },

  botaoComprar: {
    backgroundColor: '#006be6',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginLeft: 8,
  },

  textoComprar: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 13,
  },

  compra: {
    backgroundColor: '#202020',
    borderWidth: 1,
    borderColor: '#006be6',
    borderRadius: 12,
    padding: 18,
    marginBottom: 15,
  },

  compraTitulo: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  compraProduto: {
    color: '#AAAAAA',
    fontSize: 16,
  },

  compraPreco: {
    color: '#006be6',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 18,
    marginTop: 5,
  },

  campo: {
    backgroundColor: '#111111',
    color: '#FFFFFF',
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#444444',
  },

  botaoFinalizar: {
    backgroundColor: '#006be6',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 5,
  },

  textoFinalizar: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    textAlign: 'center',
  },

  voltar: {
    alignItems: 'center',
    padding: 15,
  },

  voltarTexto: {
    color: '#006be6',
    textAlign: 'center',
  },

  vazio: {
    color: '#AAAAAA',
    textAlign: 'center',
    marginTop: 30,
  },

  botao: {
    backgroundColor: '#006be6',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },

  botaoTexto: {
    color: '#101010',
    fontWeight: 'bold',
  },

  sucesso: {
    backgroundColor: '#202020',
    borderWidth: 1,
    borderColor: '#006be6',
    borderRadius: 15,
    padding: 25,
    alignItems: 'center',
    marginTop: 15,
  },

  emojiSucesso: {
    fontSize: 45,
    marginBottom: 15,
  },

  tituloSucesso: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  textoSucesso: {
    color: '#AAAAAA',
    textAlign: 'center',
    marginTop: 12,
    fontSize: 15,
  },

  produtoSucesso: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 18,
    marginTop: 20,
  },

  precoSucesso: {
    color: '#006be6',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 10,
  },

  botaoVoltarSucesso: {
    backgroundColor: '#006be6',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    width: '100%',
    marginTop: 25,
  },

  mensagem: {
    color: '#FFFFFF',
    textAlign: 'center',
    marginTop: 15,
  },

  mensagemBloqueio: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
});