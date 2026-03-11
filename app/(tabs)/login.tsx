import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Login() {
  const router = useRouter();
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  const login = () => {
    if (user === "admin" && pass === "1234") {
      router.replace("/dashboard");
    } else {
      alert("Wrong credentials");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mobile SIEM</Text>

      <TextInput
        style={styles.input}
        placeholder="Username"
        placeholderTextColor="#aaa"
        onChangeText={setUser}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#aaa"
        secureTextEntry
        onChangeText={setPass}
      />

      <TouchableOpacity style={styles.button} onPress={login}>
        <Text style={styles.btn}>Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,backgroundColor:"#0d1117",justifyContent:"center",alignItems:"center",padding:20},
  title:{fontSize:28,color:"#00ffc8",marginBottom:40,fontWeight:"bold"},
  input:{width:"100%",backgroundColor:"#161b22",padding:15,borderRadius:10,color:"white",marginBottom:15},
  button:{backgroundColor:"#00ffc8",padding:15,width:"100%",borderRadius:10,alignItems:"center"},
  btn:{fontWeight:"bold",color:"black"}
});
