import { StyleSheet } from "react-native";

export const colors = {
    main: '#e9f4fa',
    default: '#0053e2',
    transparent: 'transparent',
    white: '#fff',
    whiteSoft: '#F8FAFC',
    grey: '#d4d4d4',
    box: '#ece5b0',
    dark: '#0F172A',
    darkLight: '#283451',
    danger: '#b20e3a',
};
export const customStyles = StyleSheet.create({
    box: {
        padding: 20,
        borderRadius: 15,
        marginTop: 10,
        backgroundColor:  colors.whiteSoft,
    },
    text: {
        fontSize: 16,
        color: 'black',
        fontWeight: 'bold'
    },
    bannerContaner: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    bannerText: {
        color: colors.main,
        fontSize: 16,
    },
});