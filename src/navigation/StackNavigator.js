import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Carrinho from "../screens/Carrinho";
import Login from "../screens/Login";
import Cadastro from "../screens/Cadastro";
import Home from "../screens/Home";
import Produto from "../screens/Produto";

const Stack = createNativeStackNavigator();

export default function StackNavigator() {
  return (
    <Stack.Navigator>


      <Stack.Screen
        name="Login"
        component={Login}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="Cadastro"
        component={Cadastro}
      />

      <Stack.Screen
        name="Home"
        component={Home}
      />

      <Stack.Screen
        name="Produto"
        component={Produto}
      />

        <Stack.Screen
        name="Carrinho"
        component={Carrinho}
        />

    </Stack.Navigator>
  );
}