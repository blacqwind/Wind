import {  View, Text, Image, StyleSheet, TextInput, Pressable } from "react-native";
import { StatusBar } from "expo-status-bar"



export default function SignInScreen() {
    return (
      <View style={styles.root}>
        <StatusBar />
        <Image style={styles.illu} source={require("../../assets/images/project image.png")}></Image>
        <View>
            <Text style={styles.firstText}>Congrats you made it to sign up with us </Text>
            <Text style={styles.secondText}>Kindly input your name and craete a password to get started </Text>
        </View>

        <View>
            <TextInput placeholder="Name(Any one that matches your id)"/>
            <br/>
            <TextInput placeholder="our contact info"/>
            <br/>
            <TextInput placeholder="Password" secureTextEntry={true}/>
        </View>
        
        <Pressable style={styles.signUpButton}>
            <Text>SignUp</Text>
        </Pressable>

        <p>By signing up you agree tour Terms and Conditions</p>
        <br/>

        <p>Already have an account <a href="C:\Users\FERNANDEZ\Desktop\nandez\app\(welcome)\signin.tsx">Sign in</a></p>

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

signUpButton:{
    width:100,
    paddingVertical:20,
    backgroundColor:"blue",
    borderRadius:5,
    marginTop:15,
    display:"flex",
    alignItems:"center",
    justifyContent:"center",
// comment message

    
},


TextInput: {
    
}


})