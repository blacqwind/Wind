import { StyleSheet, View, Text} from "react-native";
import { StatusBar } from "expo-status-bar";


export default function Index() {
    return<View style={ styles.root}>
        <StatusBar />

        <text>Welcome Page</text>
    </View>
}

const styles=StyleSheet.create({
    root: {
        backgroundColor:"#fff"
    }
})