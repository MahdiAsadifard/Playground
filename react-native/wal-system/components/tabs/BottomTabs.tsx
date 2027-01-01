import React from 'react';
import {
    View,
    Text,
    StyleSheet, 
    ViewStyle,
    StyleProp,
    TextStyle,
    TouchableOpacity
    
} from 'react-native';
import { colors } from '../../common/global';
import FontAwesome from '@expo/vector-icons/build/FontAwesome';

type FontAwesomeName = React.ComponentProps<typeof FontAwesome>["name"];
    
interface IProps {
    containerStyle?: StyleProp<ViewStyle> | StyleProp<ViewStyle>[];
    items: Array<{
        iconName?: FontAwesomeName;
        iconStyle?: StyleProp<TextStyle> | StyleProp<TextStyle>[];
        text?: string;
        textStyle?: StyleProp<TextStyle>;
        onClick?: () => void | Promise<void>;
    }>
}

const BottomTabs: React.FC<IProps> = ({ 
    containerStyle,
    items
}) => {
    return (
        <View style={[Styles.container, containerStyle]}>
            {
                items?.map((item, index) => (
                    <TouchableOpacity
                        key={index}
                        style={Styles.itemsContainer}
                        onPress={item.onClick}
                    >
                        <FontAwesome
                            name={item.iconName}
                            style={[Styles.icon, item.iconStyle]}
                        />
                        <Text style={[Styles.text, item.textStyle]}>
                            {item.text}
                        </Text>
                    </TouchableOpacity>
                ))
            }
        </View >);
}

const Styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: colors.darkLight,
        paddingVertical: 10,
        borderTopWidth: 1,
        borderTopColor: colors.grey,
        // position: 'absolute',
        // bottom: 0,
        // width: '100%',
    },
    itemsContainer: {
        flex: 1,
        alignItems: 'center'
    },
    icon: {
        fontSize: 20,
        color: colors.whiteSoft,
    },
    text: {
        fontSize: 14,
        color: colors.whiteSoft,
    }
});

export default BottomTabs;