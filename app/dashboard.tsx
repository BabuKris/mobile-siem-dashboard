import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { LineChart } from "react-native-chart-kit";

const width = Dimensions.get("window").width;

/* LOG TYPE */
type Log = {
  id?: number;
  pid?: string;
  ppid?: string;
  destIp?: string;
  time?: string;
};

export default function Dashboard() {
  const router = useRouter();

  const [logs, setLogs] = useState<Log[]>([]);
  const [search, setSearch] = useState("");
  const [menu, setMenu] = useState(false);

  /* FETCH LOGS REALTIME */
  useEffect(() => {
    const fetchLogs = () => {
      fetch("http://192.168.0.103:3000/logs")
        .then(res => res.json())
        .then(data => {
          if (Array.isArray(data)) setLogs(data);
          else setLogs([data]);
        })
        .catch(err => console.log(err));
    };

    fetchLogs();
    const interval = setInterval(fetchLogs, 3000);

    return () => clearInterval(interval);
  }, []);

  /* SEARCH FILTER */
  const filteredLogs = logs.filter(log =>
    JSON.stringify(log).toLowerCase().includes(search.toLowerCase())
  );

  /* GRAPH DATA */
  const chartData = {
    labels: logs.slice(0, 6).map((_, i) => i.toString()),
    datasets: [
      {
        data:
          logs.length > 0
            ? logs.slice(0, 6).map(() => Math.floor(Math.random() * 10) + 1)
            : [0],
      },
    ],
  };

  return (
    <ScrollView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Mobile SIEM</Text>

        <TouchableOpacity onPress={() => setMenu(!menu)}>
          <Text style={styles.menu}>⋮</Text>
        </TouchableOpacity>
      </View>

      {/* DROPDOWN */}
      {menu && (
        <TouchableOpacity
          style={styles.dropdown}
          onPress={() => router.replace("/")}
        >
          <Text style={styles.logout}>Sign Out</Text>
        </TouchableOpacity>
      )}

      {/* GRAPH */}
      <Text style={styles.section}>Live Activity</Text>

      <LineChart
        data={chartData}
        width={width - 20}
        height={220}
        chartConfig={{
          backgroundColor: "#0d1117",
          backgroundGradientFrom: "#0d1117",
          backgroundGradientTo: "#0d1117",
          decimalPlaces: 0,
          color: () => "#00ffc8",
          labelColor: () => "#aaa",
        }}
        style={styles.chart}
      />

      {/* SEARCH */}
      <TextInput
        placeholder="Search logs..."
        placeholderTextColor="#666"
        style={styles.search}
        value={search}
        onChangeText={setSearch}
      />

      {/* COUNT */}
      <Text style={styles.total}>Logs: {filteredLogs.length}</Text>

      {/* LOG LIST */}
      {filteredLogs.map((log, i) => (
        <View key={i} style={styles.logCard}>
          <Text style={styles.logText}>PID: {log.pid}</Text>
          <Text style={styles.logText}>PPID: {log.ppid}</Text>
          <Text style={styles.logText}>Sysmon ID: {log.id}</Text>
          <Text style={styles.logText}>Dest IP: {log.destIp}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

/* STYLES */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0d1117",
    padding: 10,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    color: "#00ffc8",
    fontSize: 24,
    fontWeight: "bold",
  },

  menu: {
    color: "white",
    fontSize: 24,
  },

  dropdown: {
    position: "absolute",
    right: 10,
    top: 60,
    backgroundColor: "#161b22",
    padding: 10,
    borderRadius: 8,
    zIndex: 10,
  },

  logout: {
    color: "red",
    fontWeight: "bold",
  },

  section: {
    color: "white",
    fontSize: 18,
    marginTop: 20,
    marginBottom: 10,
  },

  chart: {
    borderRadius: 12,
  },

  search: {
    backgroundColor: "#161b22",
    marginTop: 20,
    padding: 12,
    borderRadius: 10,
    color: "white",
  },

  total: {
    color: "#00ffc8",
    marginTop: 15,
    fontSize: 16,
  },

  logCard: {
    backgroundColor: "#111",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: "#00ffc8",
  },

  logText: {
    color: "#fff",
    fontSize: 13,
  },
});
