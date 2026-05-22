import React from "react"; 
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

//importar os componentes de tela (screens)
import ListaProdutos from "../screens/ListaProdutos";
import Detalhe from "../screens/Detalhe";

//criar um obj do StckNavigation com desestruturação em JS
const Stack = createStackNavigator();

export default function AppNavigator(){
    return(
        //é o componente pai, é dentro dele que acontece a navegação
        <NavigationContainer> 
            {/*estrutura (telas) para a navegação*/}
            <Stack.Navigator>
                <Stack.Screen name="pag-produtos" component={ListaProdutos} options={{title: "Produto", headerTitleAlign: 'center'}}>
                </Stack.Screen>
                <Stack.Screen name="pag-detalhe" component={Detalhe}>
                </Stack.Screen>
            </Stack.Navigator>
        </NavigationContainer>
    );
}