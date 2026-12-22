import React, {useState} from "react";
import {
    StyleProp,
    TextStyle,
    View,
    Text,
    TouchableOpacity,
    StyleSheet
} from "react-native"
import { FontAwesome, Ionicons } from "@expo/vector-icons";

type FontAwesomeName = React.ComponentProps<typeof FontAwesome>["name"];

interface IProps {
    text?: string | null | undefined;
    onClick: () => void | Promise<void>;
    textStyle?: StyleProp<TextStyle>;
    iconName?: FontAwesomeName
}

const ButtonContainer: React.FC<IProps> = ({
    text,
    onClick,
    textStyle,
    iconName
}) => {

    const onCloseHandler = () => {
        if(onClick) onClick();
    }

    return (
        <TouchableOpacity
            style = {Styles.container}
            onPress={onCloseHandler}
        >
            <Text style={[Styles.text, {...textStyle}]}>{text}</Text>
            {Boolean(iconName) && (
                <FontAwesome
                    name={iconName}
                    size={24}
                    color="white"
                />
            )}
        </TouchableOpacity>
    );
};


const Styles = StyleSheet.create({
    container: {
        // flex: 1,
    },
    text: {
        color: 'white',
        fontSize: 16,
        padding: 10
    }
});

export default ButtonContainer;