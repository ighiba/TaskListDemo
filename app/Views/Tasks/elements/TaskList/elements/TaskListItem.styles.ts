import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 50,
    marginTop: 5,
    marginBottom: 5,
    borderRadius: 10,
    alignItems: "center",
    alignContent: "center",
    flexDirection: "row",
    backgroundColor: "white",
  },
  textDefault: {
    flex: 1,
    marginLeft: 20,
    fontSize: 20,
    color: "black",
  },
  textCompleted: {
    flex: 1,
    marginLeft: 20,
    fontSize: 20,
    color: "gray",
    opacity: 0.5,
    textDecorationLine: "line-through",
  },
  button: {
    width: 30,
    padding: 10,
    height: "100%"
  }
});

export default styles;