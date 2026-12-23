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

import { ScannedLabel } from "../../types/camera";

interface IProps {
    callback?: () => Promise<void> | void;
    selectedKey: string
};

const PurgingHistoryDetail: React.FC<IProps> = ({
    callback,
    selectedKey
}): React.ReactNode => {

    const [purgeList, setPurgeList] = useState<ScannedLabel[]>([]);

    const getHistory = () => {
        const _data: ScannedLabel[] = Storage.getObject<ScannedLabel[]>(selectedKey) ?? [];
        setPurgeList(_data);
    };

    const onDelete = () => {
        const isRemoved = Storage.remove(selectedKey);
        if(isRemoved) {
            if (callback) callback();
        }
    };

    useEffect(() => {
        getHistory();
    }, []);
    
    return (
        <View style={styles.container}>
            <Text style={styles.header}>{selectedKey}</Text>
            <ScrollView>
                {purgeList.map((p: ScannedLabel, index: number) => {
                    return (
                        <View style={styles.box} key={index}>
                            {
                                Object.entries(p).map(([key, value], labelIndex) => {
                                    return (
                                        <View style={styles.row} key={labelIndex}>
                                            <Text style={styles.text}>{key}</Text>
                                            <Text style={styles.text}>{value}</Text>
                                        </View>
                                    )
                                })
                            }
                        </View>
                    );
                })}
            </ScrollView>
            <View style={styles.row}>
            <ButtonContainer 
                text="Back"
                onClick={() => {
                    if(callback) callback();
                }}
            />
            <ButtonContainer 
                text="Delete"
                onClick={() => {
                    onDelete();
                }}
                containerStyle = {{
                    backgroundColor: 'red'
                }}
            />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
    },
    header: {
        backgroundColor: 'green',
        fontSize: 16,
        color: 'white',
        borderRadius: 5,
        padding: 15,
        margin: 5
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
        margin: 10
    },
    text: {
        fontSize: 14,
        color: 'black'
    }
}); 

export default PurgingHistoryDetail;