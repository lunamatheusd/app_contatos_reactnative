
import React, { useEffect, useState } from 'react';
import { Text, View, FlatList, SafeAreaView, TextInput, Button, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';

/*
 Simple Expo app that lists contacts from the proxy backend at:
 DEFAULT_BACKEND = http://localhost:3000/api/
 You can change to call the hosted API directly (not recommended for CORS) by editing BASE_URL.
*/
const BASE_URL = 'http://10.0.2.2:3000/api/'; // on Android emulator use 10.0.2.2 -> points to host machine
// If you run the backend on the same machine and use a physical device, replace with machine IP, or use the hosted API:
// const BASE_URL = 'https://api-contatos-30-05-2025-1-qypf.onrender.com/';

export default function App() {
  const [contacts, setContacts] = useState([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchContacts();
  }, []);

  async function fetchContacts() {
    setLoading(true);
    try {
      const resp = await fetch(BASE_URL + 'contatos');
      if (!resp.ok) throw new Error('Erro ao buscar contatos');
      const data = await resp.json();
      setContacts(Array.isArray(data) ? data : data.result || []);
    } catch (err) { Alert.alert('Erro', err.message); }
    setLoading(false);
  }

  async function addContact() {
    if (!name) return Alert.alert('Validação', 'Preencha o nome');
    try {
      const resp = await fetch(BASE_URL + 'contatos', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nome: name, telefone: phone }) });
      if (!resp.ok) throw new Error('Erro ao criar');
      setName(''); setPhone('');
      fetchContacts();
    } catch (err) { Alert.alert('Erro', err.message); }
  }

  async function removeContact(id) {
    try {
      const resp = await fetch(BASE_URL + `contatos/${id}`, { method: 'DELETE' });
      if (!resp.ok) throw new Error('Erro ao remover');
      fetchContacts();
    } catch (err) { Alert.alert('Erro', err.message); }
  }

  const renderItem = ({ item }) => (
    <View style={{ padding: 12, borderBottomWidth: 1, borderColor: '#ddd' }}>
      <Text style={{ fontSize: 16, fontWeight: '600' }}>{item.nome || item.name || '—'}</Text>
      <Text>{item.telefone || item.phone || ''}</Text>
      <View style={{ flexDirection: 'row', gap: 8, marginTop: 8 }}>
        <Button title="Remover" onPress={() => removeContact(item.id || item._id)} />
      </View>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: '700', marginBottom: 8 }}>Contatos</Text>
      <View style={{ marginBottom: 12 }}>
        <TextInput placeholder="Nome" value={name} onChangeText={setName} style={{ borderWidth: 1, padding: 8, marginBottom: 8 }} />
        <TextInput placeholder="Telefone" value={phone} onChangeText={setPhone} style={{ borderWidth: 1, padding: 8, marginBottom: 8 }} />
        <Button title="Adicionar" onPress={addContact} />
      </View>

      <FlatList
        data={contacts}
        keyExtractor={(item) => (item.id || item._id || String(item._id || item.id || Math.random()))}
        renderItem={renderItem}
        onRefresh={fetchContacts}
        refreshing={loading}
        ListEmptyComponent={<Text>Nenhum contato encontrado.</Text>}
      />

      <StatusBar style="auto" />
    </SafeAreaView>
  );
}
