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
import { colors, customStyles} from "../../common/global";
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
        const sortedKeys = sortKeys(_keys);
        console.log("===sorted: ", sortedKeys);
        setKeys(sortedKeys);
    };

    const sortKeys = (_keys: string[]): string[] => {
        const formatDate = (d: string) => d.replace('PURGE_ID_', '');

        return [..._keys].sort((a: string, b: string) => (a < b ? 1 : a > b ? -1 : 0));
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
            <ScrollView showsVerticalScrollIndicator={false}>
                {keys.map((k: string, index: number) => {
                    return(
                        <TouchableOpacity
                            key={k}
                            style={[styles.row, customStyles.box]}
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
        paddingVertical: 25,
        borderRadius: 10,
        marginTop: 10,
        alignItems: 'center',
        backgroundColor:  colors.box,
    },
    text: {
        fontSize: 16,
        color: 'black',
        fontWeight: 'bold'
    },
    header: {
        paddingBottom: 10,
        alignItems: 'center',
        backgroundColor: colors.transparent,
        borderRadius: 10,
        borderBottomWidth: 1,
        borderColor: colors.default
    },
    headerText: {
        color: colors.default,
        fontSize: 20
    },
}); 

export default PurgingHistory;