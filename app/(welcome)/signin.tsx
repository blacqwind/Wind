import {  View, Text, Image, StyleSheet, TextInput, Pressable } from "react-native";
import { StatusBar } from "expo-status-bar"



export default function SignInScreen() {
    return (
      <View style={styles.root}>
        <StatusBar />
        <Image style={styles.illu} source={require("../../assets/images/project image.png")}></Image>
        <View>
            <Text style={styles.firstText}>Sing In</Text>
            <Text style={styles.secondText}>Enter Valid username and password to continue</Text>
        </View>

        <View>
            <TextInput placeholder="username"/>
            <TextInput placeholder="password" secureTextEntry={true}/>
        </View>
        <Pressable style={styles.forgotView}>
        <Text style={styles.forgot}>Forgot Password</Text>

        </Pressable>
        <Pressable style={styles.loginButton}>
            <Text>Login</Text>
        </Pressable>

      </View>
    )
}


const styles = StyleSheet.create({
root: {
    backgroundColor: "#fff",
    width:"100%",
    height:"100%",
    paddingTop:30,
    display: "flex",
    flexDirection: "column",
    alignItems:"center"

},

  illu: {
    width:300,
    height:100,  
},


textBox:{
    marginTop:20,
    textAlign: "center"
},


firstText: {
    fontSize: 32,
    fontWeight: 600,
},

secondText:{
    fontSize:16,
    textAlign:"center",
    color:"gray",
    fontWeight:500,
    marginTop:10,  
},
inputContainer: {
    marginVertical: 25,

},








inputs: {
    width:300,
    padding:10,
    borderWidth:1,
    borderColor:"gray",
    borderRadius: 5,
    marginVertical:10,

},

forgot:{
    color:"blue",
    textAlign: "right",
    fontWeight:500,
    fontSize:16,


},

forgotView:{
    width:300,
    backgroundColor: "green",
    display:"flex",
    flexDirection: "row",
    justifyContent:"flex-end"
    
},
loginButton: {
    width:300,
    paddingVertical:20,
    backgroundColor:"blue",
    borderRadius:5,
    marginTop:15,
    display:"flex",
    alignItems:"center",
    justifyContent:"center",


    
},


logText:{
    color: "#fff",
    fontSize:16,
    fontWeight: 500,
},


})