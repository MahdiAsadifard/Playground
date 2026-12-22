import React, { useState, useCallback, PropsWithChildren } from "react";
import { StyleSheet, View, Text, TouchableOpacity } from "react-native";

interface IProps {
    item: any;
    callback?: (item: any) => void;
};

const ListViewRecord: React.FC<PropsWithChildren<IProps>> = ({ 
    item,
    callback,
    children
}): React.ReactNode => {
    const onPressHandler = useCallback(() => {
        callback?.(item);
    }, [item, callback]);

    return (
        <TouchableOpacity
            style={Styles.container} 
            onPress={onPressHandler}>
            {
                Object.entries(item)
                .map(([key, value], i) => {
                    return (
                        <View key={i} style={Styles.row}>
                            <Text style={Styles.text} >{key}</Text>
                            <Text style={Styles.text} >{value?.toString() ?? "NOT_FOUND"}</Text>
                        </View>
                    );
                })
            }
        </TouchableOpacity>
    );
};

const Styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
    },
    text: {
        color: 'black',
        fontSize: 16 
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    }
});


export default ListViewRecord;