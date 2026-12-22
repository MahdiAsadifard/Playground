import { SafeAreaView } from 'react-native-safe-area-context';
import React, {PropsWithChildren, useState} from "react";
import {
    View,
    Text,
    Modal,
    TouchableOpacity,
    ScrollView,
    StyleSheet
} from "react-native"

interface IProps {
    visibleModal: boolean;
    text: string | null | undefined;
    onClosed: () => void;
}

const ModalContainer: React.FC<PropsWithChildren<IProps>> = ({
    visibleModal = false,
    text,
    onClosed,
    children
}) => {
    const [visible, setVisible] = useState<boolean>(visibleModal);

    const onClose = () => {
        setVisible(false);
        if(onClosed) onClosed();
    }

    return (
        <Modal
            animationType="slide"
            visible={visible}
            style={Styles.container}
            hardwareAccelerated={true}
            navigationBarTranslucent={true}
            onRequestClose={onClose}
            presentationStyle='pageSheet'
            statusBarTranslucent={true}
        >
            <SafeAreaView style={Styles.container}>
                <ScrollView>
                    <Text 
                        numberOfLines={1}
                        style={Styles.header}>{text}</Text>
                    {children}
                </ScrollView>
                <TouchableOpacity
                    style = {Styles.closeModal}
                    onPress={onClose}
                >
                    <Text style={Styles.closeText}>Close</Text>
                </TouchableOpacity>
            </SafeAreaView>
        </Modal>
    );
};


const Styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        padding: 10,
        alignSelf: 'center',
        fontSize: 20,
        backgroundColor:'gray',
        color: 'white',
        borderRadius: 10,
        margin: 10,
    },
    actionsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        padding: 20,
    },
    closeModal: {
        backgroundColor: 'green',
        alignItems: 'center',
        alignContent: 'center',
        margin: 10,
        borderRadius: 5
    },
    closeText: {
        color: 'white',
        fontSize: 16,
        padding: 10
    }
});

export default ModalContainer;