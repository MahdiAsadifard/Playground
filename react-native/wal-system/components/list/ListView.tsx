import React, { useState, useCallback, PropsWithChildren } from "react";
import { StyleSheet, View, Text, FlatList } from "react-native";

import ListViewRecord from "./ListViewRecord";

interface IProps {
    data: any[];
};

const ListView: React.FC<PropsWithChildren<IProps>> = ({ 
    data,
    children
}): React.ReactNode => {

    if(data?.length === 0) {
        return (
            <View style={Styles.container}></View>
        );
    }

    const onRecordCallback = useCallback((item: any) => {
       // console.log("=== listview-record-callback: ", item);
    }, []);

    const onItemSeparatorComponent = useCallback(() => {
        return (
            <View style={Styles.divider}></View>
        );
    }, []);

    
    const renderList = useCallback(
        ({item, index}:{item: any, index: number}) => {
            return (
                <ListViewRecord
                    key={index} 
                    item={item}
                    callback={onRecordCallback}
                />
            );
        }
    , []);

    return (
        <FlatList style={Styles.container} 
            data={data}
            keyExtractor={(item, index) => index.toString()} 
            renderItem={renderList}
            ItemSeparatorComponent={onItemSeparatorComponent}    
        />
    );
};

const Styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    divider: {
        height: 1,
        backgroundColor: "#ccc"
    },
});

export default ListView;