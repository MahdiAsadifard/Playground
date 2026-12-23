import React, {useState, useEffect} from "react";
import {
    View,
    Text,
    ScrollView,
    StyleSheet,
    TouchableOpacity
} from "react-native";
import * as Storage from "../../common/mmkv/mmkvStorage";
import ButtonContainer from "../../components/Button/ButtonContainer";
import PurgingHistoryDetail from "./historyDetail";

interface IProps {
    callback: () => Promise<void> | void;
};

const PurgingHistory: React.FC<IProps> = ({
    callback
}): React.ReactNode => {
    const [visibleDetail, setVisibleDetail] = useState<boolean>(false);
    const [keys, setKeys] = useState<Array<string>>([]);
    const [selectedKey, setSelectedKeys] = useState<string>("");
    
    const getHistory = () => {
        const _keys: Array<string> = Storage.getAllKeys();
        setKeys(_keys);
    };

    const onPressHandler = (_key: string) => {
        setSelectedKeys(_key);
        setVisibleDetail(true);
    };

    useEffect(() => {
        getHistory();
    }, []);
    

    if(visibleDetail) {
        return (
            <PurgingHistoryDetail
                selectedKey={selectedKey}
                callback={() => {
                    setVisibleDetail(false);
                    setSelectedKeys("");
                    getHistory();
                }}
            /> 
        );
    };

    return (
        <View style={styles.container}>
            <ScrollView>
                {keys.map((k: string, index: number) => {
                    return(
                        <TouchableOpacity
                            key={k}
                            style={styles.box}
                            onPress={() => onPressHandler(k)}
                        >
                            <Text style={styles.text}>{k}</Text>
                        </TouchableOpacity>
                    )
                })}
            </ScrollView>
            <ButtonContainer 
                text="Back"
                onClick={() => {
                    if(callback) callback();
                }}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
    },
    box: {
        padding: 10,
        borderWidth: 1,
        borderRadius: 5,
        borderColor: 'grey',
        margin: 10
    },
    text: {
        fontSize: 14,
        color: 'black'
    }
}); 

export default PurgingHistory;