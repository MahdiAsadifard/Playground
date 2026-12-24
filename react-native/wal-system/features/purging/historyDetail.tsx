import React, {useState, useEffect, useRef} from "react";
import {
    View,
    Text,
    ScrollView,
    StyleSheet,
    Alert,
    TouchableOpacity,
} from "react-native";
import * as Storage from "../../common/mmkv/mmkvStorage";
import ButtonContainer from "../../components/Button/ButtonContainer";
import Purging from "./Purging";
import BottomSheet, { BottomSheetModal, BottomSheetView } from '@expo/ui/community/bottom-sheet';

import { customizePurgingHeader } from "./helpers/helper";
import { ScannedLabel } from "../../types/camera";

interface IProps {
    callback?: () => Promise<void> | void;
    purgeKey: string
};

const PurgingHistoryDetail: React.FC<IProps> = ({
    callback,
    purgeKey
}): React.ReactNode => {

    const [purgeList, setPurgeList] = useState<ScannedLabel[]>([]);
    const [visiblePurging, setVisiblePurging] = useState<boolean>(false);

    const modalRef = useRef<BottomSheetModal>(null);

    const headerText = customizePurgingHeader(purgeKey);

    const getHistory = () => {
        const _data: ScannedLabel[] = Storage.getObject<ScannedLabel[]>(purgeKey) ?? [];
        setPurgeList(_data);
    };

    const onDelete = () => {
        const doDelete = () => {
            const isRemoved = Storage.remove(purgeKey);
            if(isRemoved) {
                if (callback) callback();
            }
        };
        
        Alert.alert(
            "Delete",
            "Are you sure to delete this item?", 
            [
                { text: 'Cancel', style: 'cancel'},
                {text: 'Delete', style: 'destructive', onPress: () => doDelete()}
            ],
            { cancelable: true }
        )        
    };

    const onContinuePurgning = () => setVisiblePurging(true);

    const removeFromPurged = (item: ScannedLabel) => {
        const doRemove = () => {
            const updatedItems: ScannedLabel[] = Storage
                .getObject<ScannedLabel[]>(purgeKey)
                ?.filter(x => x.id !== item.id) ?? [];
            
            Storage.setObject<ScannedLabel[]>({
                name: purgeKey,
                object: updatedItems || []
            });

            getHistory();
        };

        Alert.alert(
            'Remove',
            `Remove "${item.productName}" from the list? This cannot be undone.`,
            [
                {text: 'Cancel', style: 'cancel'},
                {text: 'Delete', style: "destructive", onPress:() => doRemove()}
            ],
            {cancelable: true}
        );
    };

    const toggleRequired = (item: ScannedLabel) => {
        const purgedItem: ScannedLabel[] | undefined = Storage.getObject(purgeKey);
        const _find = purgedItem?.find(x => x.id == item.id)
        if(_find)
        {
            _find.required = !_find.required;
            Storage.setObject({
                name: purgeKey,
                object: purgedItem
            });
            getHistory();
        }
    };

    const openMenuSheet = () => {
        modalRef.current?.present();
    };

    const detailList = () => {
        return (
             <ScrollView>
                {purgeList.map((purgeItem: ScannedLabel, index: number) => {
                    return (
                        <View style={styles.box} key={index}>
                            {
                                Object.entries(purgeItem).map(([key, value], labelIndex) => {
                                    return (
                                        <View style={[styles.row, {justifyContent: 'space-between'}]} key={labelIndex}>
                                            <Text style={styles.text}>{key}</Text>
                                            <Text style={styles.text}>{value?.toString()}</Text>
                                        </View>
                                    )
                                })
                            }
                            <View style={[styles.row]}>
                                <ButtonContainer 
                                    iconName="trash-o"
                                    iconStyle={{
                                        color: 'red'
                                    }}
                                    onClick={() => {
                                        removeFromPurged(purgeItem);
                                    }}
                                    containerStyle = {{
                                        backgroundColor: 'transparent',
                                        borderWidth: 0
                                    }}
                                />
                                <ButtonContainer 
                                    iconName={purgeItem.required ? "thumbs-up" : "thumbs-o-up"}
                                    iconStyle={{
                                        color: 'green'
                                    }}
                                    onClick={() => {
                                        toggleRequired(purgeItem);
                                    }}
                                    containerStyle = {{
                                        backgroundColor: 'transparent',
                                        borderWidth: 0
                                    }}
                                />
                            </View>
                        </View>
                    );
                })}
            </ScrollView>
        )
    };
    
    useEffect(() => {
        getHistory();
    }, []);
    
    if(visiblePurging) {
        return (
            <Purging
                history={{
                    scannedId: purgeKey,
                    scannedLabel: purgeList
                }}
                callback={() => {
                    setVisiblePurging(false)
                    getHistory();
                }}
            />
        );
    };
    return (
        <View style={styles.container}>
            <View style={[styles.row, styles.header, { justifyContent: 'space-evenly', alignItems: 'center'}]}>
                <ButtonContainer 
                    iconName="arrow-circle-left"
                    onClick={() => {
                        if(callback) callback();
                    }}
                    containerStyle = {{
                        borderWidth:0,
                    }}
                    iconStyle={{
                        fontSize: 30
                    }}
                />
                <Text style={[styles.text, {color: 'white'}]}>{headerText}</Text>
                <ButtonContainer 
                    iconName="filter"
                    containerStyle={{
                        borderWidth: 0,
                        borderColor: 'transparent'
                    }}
                    onClick={() => openMenuSheet()}
                    />
            </View>
            {detailList()}

            <BottomSheetModal 
                ref={modalRef}
                snapPoints={['50%', '90%']}
                enablePanDownToClose
            >
                <BottomSheetView style={{padding: 24}}>
                    <TouchableOpacity style={[styles.row, styles.actionMenuContainer]} onPress={onContinuePurgning}>
                        <Text>Continue Purging</Text>
                        <ButtonContainer 
                            onClick={() => {
                                onContinuePurgning();
                            }}
                            containerStyle = {styles.actionMenuContainer}
                            iconName="camera"
                            iconStyle={styles.actionMenuIcon}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.row, styles.actionMenuContainer]} onPress={onDelete}>
                        <Text>Delete</Text>
                        <ButtonContainer 
                            onClick={() => {
                                onContinuePurgning();
                            }}
                            containerStyle = {styles.actionMenuContainer}
                            iconName="trash"
                            iconStyle={styles.actionMenuIcon}
                        />
                    </TouchableOpacity>
                </BottomSheetView>
            </BottomSheetModal>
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
        justifyContent: 'space-around'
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
    },
    actionMenuContainer: {
        backgroundColor: 'transparent',
        margin: 10,
        borderBottomWidth: 1,
        borderBottomColor: 'grey',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    actionMenuIcon: {
        color: 'black',
    },
}); 

export default PurgingHistoryDetail;