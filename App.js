import React, { useState } from 'react';
import { View, Text, TextInput, Button, Pressable, StyleSheet, Alert, ScrollView } from 'react-native';

export default function TpCalculatrice() {

  // États
  const [val1, setVal1] = useState('');
  const [val2, setVal2] = useState('');
  const [operateur, setOperateur] = useState(null);
  const [resultat, setResultat] = useState(null);

  // Handler Calcul
  const handleCalcul = () => {
    const n1 = parseFloat(val1);
    const n2 = parseFloat(val2);

    if (isNaN(n1) || isNaN(n2)) {
      Alert.alert("Erreur", "Veuillez entrer deux nombres valides.");
      return;
    }

    if (!operateur) {
      Alert.alert("Erreur", "Veuillez choisir un opérateur.");
      return;
    }

    let res = 0;

    switch (operateur) {
      case '+': res = n1 + n2; break;
      case '-': res = n1 - n2; break;
      case '*': res = n1 * n2; break;
    }

    setResultat(res);
  };

  // Handler Clear
  const handleClear = () => {
    setVal1('');
    setVal2('');
    setOperateur(null);
    setResultat(null);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.title}>TP Calculatrice</Text>

      {/* Champ 1 */}
      <Text style={styles.label}>Valeur 1 :</Text>
      <TextInput
        style={styles.input}
        placeholder="Entrez un nombre"
        keyboardType="numeric"
        value={val1}
        onChangeText={setVal1}
      />

      {/* Champ 2 */}
      <Text style={styles.label}>Valeur 2 :</Text>
      <TextInput
        style={styles.input}
        placeholder="Entrez un nombre"
        keyboardType="numeric"
        value={val2}
        onChangeText={setVal2}
      />

      {/* Opérateurs */}
      <Text style={styles.label}>Choisissez l’opération :</Text>

      <View style={styles.row}>
        <Pressable
          style={[styles.opBtn, operateur === '+' && styles.opActive]}
          onPress={() => setOperateur('+')}
        >
          <Text style={styles.opText}>+</Text>
        </Pressable>

        <Pressable
          style={[styles.opBtn, operateur === '-' && styles.opActive]}
          onPress={() => setOperateur('-')}
        >
          <Text style={styles.opText}>-</Text>
        </Pressable>

        <Pressable
          style={[styles.opBtn, operateur === '*' && styles.opActive]}
          onPress={() => setOperateur('*')}
        >
          <Text style={styles.opText}>*</Text>
        </Pressable>
      </View>

      {/* Calcul */}
      <Button title="Calculer" onPress={handleCalcul} />

      {/* Résultat */}
      {resultat !== null && (
        <Text style={styles.result}>
          Résultat : {resultat}
        </Text>
      )}

      {/* Clear */}
      <Pressable style={styles.clearBtn} onPress={handleClear}>
        <Text style={styles.clearText}>Clear</Text>
      </Pressable>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center'
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 30
  },
  label: {
    alignSelf: 'flex-start',
    marginTop: 10,
    fontSize: 16
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#aaa',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
    marginVertical: 15
  },
  opBtn: {
    backgroundColor: '#ddd',
    padding: 15,
    borderRadius: 8,
    width: 60,
    alignItems: 'center'
  },
  opActive: {
    backgroundColor: '#007BFF'
  },
  opText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'black'
  },
  result: {
    marginTop: 25,
    fontSize: 20,
    fontWeight: 'bold',
    color: 'green'
  },
  clearBtn: {
    marginTop: 20,
    backgroundColor: 'red',
    padding: 12,
    borderRadius: 8
  },
  clearText: {
    color: 'white',
    fontWeight: 'bold'
  }
});
