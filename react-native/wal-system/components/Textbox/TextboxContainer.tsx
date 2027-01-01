import React, {useState} from "react";
import {
    StyleProp,
    TextStyle,
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ViewStyle,
    TextInput,
    TextInputChangeEvent
} from "react-native"
import { FontAwesome, FontAwesome5, Ionicons } from "@expo/vector-icons";
import { colors } from "../../common/global";

type FontAwesomeName = React.ComponentProps<typeof FontAwesome>["name"];

interface IProps {
    value?: string | null | undefined;
    placeholder?: string | null | undefined;
    containerStyle?: StyleProp<ViewStyle> | StyleProp<ViewStyle>[];
    textboxStyle?: StyleProp<TextStyle>;
    iconName?: FontAwesomeName;
    iconStyle?: StyleProp<TextStyle> | StyleProp<TextStyle>[];
    onTextChanged?: (text: string) => void;
}

const TextboxContainer: React.FC<IProps> = ({
    value,
    placeholder,
    containerStyle,
    textboxStyle,
    iconName,
    iconStyle,
    onTextChanged
}) => {

    const onFocus = () => {
        console.log("--")
    };

    return (
        <View
            style = {[Styles.container, Styles.row, {...containerStyle}]}
        >
            <TextInput
                placeholder={placeholder ?? ""}
                style={[Styles.text, {...textboxStyle}]}
                onFocus={onFocus}
                value={value ?? ""}
                onChangeText={(text) => onTextChanged?.(text)}
            />
            {Boolean(iconName) && (
                <FontAwesome
                    name={iconName}
                    style={[Styles.icon, {...iconStyle}]}
                />
            )}
        </View>
    );
};


const Styles = StyleSheet.create({
    container: {
        borderRadius: 15,
        backgroundColor: colors.whiteSoft,
        padding: 10,
        borderWidth:1,
        borderColor: colors.grey,
    },
    row: {
        flexDirection: 'row',
    },
    text: {
        flex: 1,
        color: colors.darkLight,
        fontSize: 16,
        padding: 10,
    },
    icon: {
        fontSize: 24,
        color: colors.darkLight,
        alignSelf:'center'
    }
});

export default TextboxContainer;