import React, {useState} from "react";
import {
    StyleProp,
    TextStyle,
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ViewStyle,
} from "react-native"
import { FontAwesome, FontAwesome5, Ionicons } from "@expo/vector-icons";

type FontAwesomeName = React.ComponentProps<typeof FontAwesome>["name"];

interface IProps {
    text?: string | null | undefined;
    onClick: () => void | Promise<void>;
    containerStyle?: StyleProp<ViewStyle>;
    textStyle?: StyleProp<TextStyle>;
    iconName?: FontAwesomeName;
    iconStyle?: StyleProp<TextStyle>;
}

const ButtonContainer: React.FC<IProps> = ({
    text,
    onClick,
    containerStyle,
    textStyle,
    iconName,
    iconStyle,
}) => {

    const onCloseHandler = () => {
        if(onClick) onClick();
    }

    return (
        <TouchableOpacity
            style = {[Styles.container, {...containerStyle}]}
            onPress={onCloseHandler}
        >
            {Boolean(iconName) && (
                <FontAwesome
                name={iconName}
                style={[Styles.icon, {...iconStyle}]}
                />
            )}
            {text !== undefined &&
                <Text style={[Styles.text, {...textStyle}]}>{text}</Text>
            }
        </TouchableOpacity>
    );
};


const Styles = StyleSheet.create({
    container: {
        borderRadius: 5,
        borderWidth: 1,
        alignItems: 'center',
        backgroundColor: 'green',
    },
    text: {
        color: 'white',
        fontSize: 16,
        padding: 10,
    },
    icon: {
        fontSize: 24,
        color: 'white',
    }
});

export default ButtonContainer;