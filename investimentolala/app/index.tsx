import { useState } from "react";
import { Text, View, Button } from "react-native";
import { StyleSheet } from "react-native";
import { TextInput } from "react-native-gesture-handler";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#e0f7fa", // azul claro
  },
  title: {
    fontSize: 22,
    color: "#a1a1a1ff", // verde escuro
    fontWeight: "bold",
  },
  text: {
    fontSize: 20,
    color: "#004d40", // verde mais escuro
  },
  input: {
    width: "80%",
    borderWidth: 2,
    padding: 10,
    borderRadius: 8,
    backgroundColor: "#ffffff"
  },
  button: {
    marginVertical: 10,
    backgroundColor: "#758f00ff"
  },
  imcResult: {
    fontSize: 18,
    color: "#d815b7ff", // laranja
    marginTop: 10,
    fontWeight: "bold"
  }
});

export default function Index() {
  // Montante e Parcela
  const [capital, setCapital] = useState("");
  const [taxa, setTaxa] = useState("");
  const [tempo, setTempo] = useState("");
  const [resultado, setResultado] = useState("");

  const calcularMontante = () => {
    const c = parseFloat(capital.replace(",", "."));
    const i = parseFloat(taxa.replace(",", "."));
    const t = parseFloat(tempo.replace(",", "."));
    if (!c || !i || !t) {
      setResultado("Preencha todos os campos corretamente.");
      return;
    }
    const m = c * Math.pow((1 + i), t);
    const p = m / t;
    setResultado(`Montante: R$ ${m.toFixed(2)} 
    Parcela: R$ ${p.toFixed(2)}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Investimento Mensal:</Text>
      <TextInput
        placeholder="Digite o valor"
        style={styles.input}
        value={capital}
        onChangeText={setCapital}
        keyboardType="numeric"
      />
      <Text style={styles.title}>Numero de mêses:</Text>
      <TextInput
        placeholder="Quantos meses deseja investir"
        style={styles.input}
        value={taxa}
        onChangeText={setTaxa}
        keyboardType="numeric"
      />
      <Text style={styles.title}>Taxa de juros ao Mês:</Text>
      <TextInput
        placeholder="Digite a Taxa de juros"
        style={styles.input}
        value={tempo}
        onChangeText={setTempo}
        keyboardType="numeric"
      />
      <Button
        title="Simular"
        color="#7a15d8ff"
        onPress={calcularMontante}
      />
      {resultado !== "" && (
        <Text style={styles.imcResult}>{resultado}</Text>
      )}
    </View>
  );
}