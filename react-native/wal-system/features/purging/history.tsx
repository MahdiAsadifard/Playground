import React, {useState, useEffect} from "react";
import {
    View,
    Text,
    ScrollView,
    StyleSheet,
    TouchableOpacity
} from "react-native";
import * as Storage from "../../common/mmkv/mmkvStorage";
import PurgingHistoryDetail from "./historyDetail";
import ButtonContainer from "../../components/Button/ButtonContainer";

import { customizePurgingHeader } from "./helpers/helper";
import { colors } from "../../common/global";
interface IProps {
    callback?: () => Promise<void> | void;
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
                purgeKey={selectedKey}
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
            <View style={styles.header}>
                <Text style={styles.headerText}>History</Text>
            </View>
            <ScrollView>
                {keys.map((k: string, index: number) => {
                    return(
                        <TouchableOpacity
                            key={k}
                            style={[styles.box, styles.row]}
                            onPress={() => onPressHandler(k)}
                        >
                            <Text style={styles.text}>{customizePurgingHeader(k)}</Text>
                            <ButtonContainer
                                onClick={() => {onPressHandler(k)}}
                                iconName="caret-right"
                                iconStyle={{
                                    color: colors.default
                                }}
                                containerStyle={{
                                    backgroundColor: colors.transparent
                                }}
                            />
                        </TouchableOpacity>
                    )
                })}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    box: {
        padding: 10,
        borderWidth: 1,
        borderRadius: 5,
        borderColor: 'grey',
        marginTop: 10,
        alignItems: 'center'
    },
    text: {
        fontSize: 14,
        color: 'black'
    },
    header: {
        padding: 10,
        alignItems: 'center',
        backgroundColor: colors.default,
        borderRadius: 10
    },
    headerText: {
        color: colors.white,
        fontSize: 18
    },
}); 

export default PurgingHistory;