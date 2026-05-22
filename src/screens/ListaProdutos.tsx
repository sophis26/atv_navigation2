import React from 'react'; 
import {View, Text, Button,StyleSheet} from 'react-native'; 

export default function ListaProdutos({navigation}: any ){
    //mock:
    const Livro = {
        id: '123', 
        titulo: 'Diário de um banana', 
        editora: 'Moderna'
    }

    const handleVerDetalhe = () => {
        navigation.navigate('pag-detalhe',{
            idlivro: Livro.id,
            titulolivro: Livro.titulo, 
            editoralivro: Livro.editora,

        });
    }

    return (
        <View style= { styles.container}>
            <Text style={{fontSize: 30 }}>Lista de produtos</Text>
            <Button title= 'Ver detalhes do livro' onPress={handleVerDetalhe}/>
        </View>

    );
    
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center', 
        alignItems: 'center', 
        backgroundColor: 'yellow',
    }
})