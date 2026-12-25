import { StyleSheet } from "react-native";

export const colors = {
    main: '#e9f4fa',
    default: '#0053e2',
    transparent: 'transparent',
    white: '#fff',
    box: '#ece5b0'
};
export const customStyles = StyleSheet.create({
    box: {
        padding: 20,
        borderRadius: 10,
        marginTop: 10,
        backgroundColor:  colors.box,
    },
    text: {
        fontSize: 16,
        color: 'black',
        fontWeight: 'bold'
    },
});