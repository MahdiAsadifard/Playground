import React, {useState, useEffect, useRef} from "react";
import {
    View,
    Text,
    ScrollView,
    StyleSheet,
    Alert,
    TouchableOpacity,
} from "react-native";
import FontAwesome from '@expo/vector-icons/FontAwesome';
import BottomSheet, { BottomSheetModal, BottomSheetView } from '@expo/ui/community/bottom-sheet';
import * as Storage from "../../common/mmkv/mmkvStorage";
import ButtonContainer from "../../components/Button/ButtonContainer";
import Purging from "./Purging";

import { customizePurgingHeader } from "./helpers/helper";
import { ScannedLabel } from "../../types/camera";
import { colors, customStyles } from "../../common/global";
import { PurgingSort } from "../../types/puring";
import { useBanner } from "../../common/hooks/bannerHook";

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
    const [sortStatus, setSortStatus] = useState<{type: PurgingSort, isSorted: boolean}>({
        type: PurgingSort.LOCATIONS,
        isSorted: false,
    });

    const { updateBannerContent } = useBanner();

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

    const onContinuePurgning = () => {
        setVisiblePurging(true);
    }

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
            if(sortStatus.isSorted) onSorting(PurgingSort.LOCATIONS);
        }
    };

    const openMenuSheet = () => {
        modalRef.current?.present();
    };

    const _bannerHeader =(isContinuePurging?: boolean) => {
        return (
            <>
                <View style={[styles.row,
                    {
                        justifyContent: 'flex-start',
                        alignItems: 'center',
                        borderBottomColor: colors.white,
                        borderBottomWidth: 0.5,
                    }
                ]}>
                    <ButtonContainer
                        iconName="arrow-left"
                        onClick={() => {
                            if(callback) callback();
                        }}
                        iconStyle={{
                            fontSize: 18,
                            paddingLeft: 0,
                            marginLeft: 0
                        }}
                        containerStyle={styles.bannerIcon}
                    />
                    <Text style={[styles.text, {color: 'white', fontSize: 18 }]}>Scan Session</Text>
                </View>
                <Text style={[styles.text, {color: 'white', fontSize: 18, padding: 10 }]}>
                    {headerText}
                </Text>
            </>
        );
    };
    const _bannerActions = () => {
        return (
            <View style={[styles.row,
                {
                    alignItems: 'center',
                    alignSelf: 'flex-end',
                },
            ]}>
            <ButtonContainer 
                    iconName="trash-o"
                    containerStyle={styles.bannerIcon}
                    onClick={() => onDelete()}
                />
                <View style={{flex: 1}}></View>
                <ButtonContainer 
                    iconName="camera"
                    containerStyle={styles.bannerIcon}
                    onClick={() => onContinuePurgning()}
                />
                <ButtonContainer 
                    iconName="refresh"
                    containerStyle={styles.bannerIcon}
                    onClick={() => getHistory()}
                />
                <ButtonContainer 
                    iconName="sort-amount-asc"
                    containerStyle={styles.bannerIcon}
                    onClick={() => onSorting(PurgingSort.LOCATIONS)}
                />
                <ButtonContainer 
                    iconName="ellipsis-v"
                    containerStyle={styles.bannerIcon}
                    onClick={() => openMenuSheet()}
                />
            </View>
        )
    };

    const onSorting = (type: PurgingSort) => {
        if (type === null || type === undefined) return;

        setPurgeList(prev =>
            [...prev].sort((a, b) => {
                if (!a.primaryLocation) return b.primaryLocation ? 1 : 0; // no location goes last
                if (!b.primaryLocation) return -1;
                return a.primaryLocation.localeCompare(b.primaryLocation, undefined, { numeric: true });
            })
        );
        setSortStatus({
            isSorted: true,
            type: type
        });
    };
   
    const loadBanner = () => updateBannerContent(
        <>
            {_bannerHeader(false)}
            {_bannerActions()}
        </>);

    const onFilterRequired = () => {
        setPurgeList(prev => 
            [...prev].filter(x => x.required)
        );
    };

    useEffect(() => {
        loadBanner();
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
                    console.log("callback called");
                    setVisiblePurging(false);
                    loadBanner();
                    getHistory();
                }}
            />
        );
    };

    return (
        <View style={[styles.container, styles.padding]}>
            <View style={[styles.row]}>
                <TouchableOpacity 
                    style={[styles.summary]} 
                    onPress={getHistory}
                >
                    <Text style={[styles.summaryText]}>Total: {purgeList?.length?? 0}</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                    style={[styles.summary]} 
                    onPress={onFilterRequired}
                >
                    <Text style={[styles.summaryText]}>Approved/Verified: {purgeList?.filter(x => x.required)?.length ?? 0}</Text>
                </TouchableOpacity>
            </View>
            <ScrollView  showsVerticalScrollIndicator={false}>
                {purgeList.map((purgeItem: ScannedLabel, index: number) => {
                    return (
                        <View style={[
                                styles.row,
                                customStyles.box,
                            ]} key={index}>
                                <View style={{
                                    backgroundColor: purgeItem.required ? colors.default : colors.main,
                                    height: 25,
                                    width: 25,
                                    borderRadius: 50 / 2,
                                    alignSelf: 'center'
                                }}>
                                </View>
                                <View style={[styles.container, styles.padding]}>
                                    <Text style={[
                                        styles.container,
                                        styles.text,
                                        {
                                            fontWeight: 'bold'
                                        }
                                        ]}>{purgeItem.productName}</Text>
                                    <Text numberOfLines={1} style={[
                                        styles.container,
                                        styles.text,
                                        {
                                            opacity: 0.5,
                                            fontSize: 10,
                                        }
                                        ]}>ID: {purgeItem.id}</Text>
                                    <View style={[styles.row_between]}>
                                        <View>
                                            <>
                                                <Text numberOfLines={1} style={[
                                                    styles.detail_text
                                                ]}>
                                                    <FontAwesome style={styles.detail_icon} name="barcode" /> UPC
                                                </Text>
                                                <Text numberOfLines={1} style={[
                                                    styles.container,
                                                    styles.text,
                                                    {
                                                        paddingHorizontal: 10
                                                    }
                                                ]}>
                                                    {purgeItem.upc}
                                                </Text>
                                            </>
                                            <>
                                                <Text numberOfLines={1} style={[
                                                    styles.detail_text
                                                ]}>
                                                    <FontAwesome style={styles.detail_icon} name="cube" /> Case Pack
                                                </Text>
                                                <Text numberOfLines={1} style={[
                                                    styles.container,
                                                    styles.text,
                                                    {
                                                        paddingHorizontal: 10
                                                    }
                                                ]}>
                                                    {purgeItem.casePack}
                                                </Text>
                                            </>
                                            <>
                                                <Text numberOfLines={1} style={[
                                                    styles.detail_text
                                                ]}>
                                                    <FontAwesome style={styles.detail_icon} name="clock-o" /> Scanned
                                                </Text>
                                                <Text numberOfLines={1} style={[
                                                    styles.container,
                                                    styles.text,
                                                    {
                                                        paddingHorizontal: 10
                                                    }
                                                ]}>
                                                    {purgeItem.scannedAt?.toString()}
                                                </Text>
                                            </>
                                        </View>
                                        <View>
                                            <>
                                                <Text numberOfLines={1} style={[
                                                    styles.detail_text
                                                ]}>
                                                    <FontAwesome style={styles.detail_icon} name="tag" /> Label ID
                                                </Text>
                                                <Text numberOfLines={1} style={[
                                                    styles.container,
                                                    styles.text,
                                                    {
                                                        paddingHorizontal: 10
                                                    }
                                                ]}>
                                                    {purgeItem.labelId}
                                                </Text>
                                            </>
                                            <>
                                                <Text numberOfLines={1} style={[
                                                    styles.detail_text
                                                ]}>
                                                    <FontAwesome style={styles.detail_icon} name="location-arrow" /> Location
                                                </Text>
                                                <Text numberOfLines={1} style={[
                                                    styles.container,
                                                    styles.text,
                                                    {
                                                        paddingHorizontal: 10
                                                    }
                                                ]}>
                                                    {purgeItem.primaryLocation}
                                                </Text>
                                            </>
                                            <View style={{flex:1}}>
                                                <Text numberOfLines={1} style={[
                                                    styles.detail_text
                                                ]}>
                                                    <FontAwesome style={styles.detail_icon} name="location-arrow" /> Locations
                                                </Text>
                                                <Text numberOfLines={1} style={[
                                                    styles.container,
                                                    styles.text,
                                                    {
                                                        paddingHorizontal: 10
                                                    }
                                                ]}>
                                                    {purgeItem.allLocations}
                                                </Text>
                                            </View>
                                        </View>
                                    </View>
                                    <View style={[styles.row, {
                                        marginTop: 10,
                                        justifyContent: 'space-between'
                                    }]}>
                                        <ButtonContainer 
                                            iconName="trash-o"
                                            text="Delete"
                                            textStyle={{
                                                color: colors.whiteSoft,
                                            }}
                                            iconStyle={{
                                                color: colors.whiteSoft,
                                            }}
                                            onClick={() => {
                                                removeFromPurged(purgeItem);
                                            }}
                                            containerStyle = {{
                                                backgroundColor: colors.danger,
                                                borderRadius: 15,
                                                paddingHorizontal: 10,
                                            }}
                                            />
                                        <ButtonContainer 
                                            iconName={purgeItem.required ? "thumbs-up" : "thumbs-o-up"}
                                            text= "Approve/Verify"
                                            textStyle={{
                                                color: colors.whiteSoft
                                            }}
                                            iconStyle={{
                                                color: colors.whiteSoft
                                            }}
                                            onClick={() => {
                                                toggleRequired(purgeItem);
                                            }}
                                            containerStyle = {{
                                                backgroundColor: colors.darkLight,
                                                borderRadius: 15,
                                                paddingHorizontal: 20,
                                            }}
                                        />
                                    </View>
                                
                                </View>
                        </View>
                    );
                })}
            </ScrollView>
            <BottomSheetModal 
                ref={modalRef}
                snapPoints={['50%', '90%']}
                enablePanDownToClose
            >
                <BottomSheetView style={{padding: 24}}>
                    <ScrollView>
                        <TouchableOpacity style={[styles.row, styles.actionMenuContainer]} onPress={onContinuePurgning}>
                            <Text>Continue Purging</Text>
                            <ButtonContainer 
                                onClick={onContinuePurgning}
                                containerStyle = {styles.actionMenuContainer}
                                iconName="camera"
                                iconStyle={styles.actionMenuIcon}
                            />
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.row, styles.actionMenuContainer]} onPress={() => onSorting(PurgingSort.LOCATIONS)}>
                            <Text>Sort by Location</Text>
                            <ButtonContainer 
                                onClick={() => onSorting(PurgingSort.LOCATIONS)}
                                containerStyle = {styles.actionMenuContainer}
                                iconName="sort-amount-asc"
                                iconStyle={styles.actionMenuIcon}
                            />
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.row, styles.actionMenuContainer]} onPress={onDelete}>
                            <Text>Delete</Text>
                            <ButtonContainer 
                                onClick={onDelete}
                                containerStyle = {styles.actionMenuContainer}
                                iconName="trash"
                                iconStyle={styles.actionMenuIcon}
                            />
                        </TouchableOpacity>
                    </ScrollView>
                </BottomSheetView>
            </BottomSheetModal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    padding: {
        padding: 10,
    },
    header: {
        backgroundColor: colors.default,
        fontSize: 16,
        color: 'white',
        borderRadius: 10,
        padding: 15,
        margin: 5
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-around'
    },
    row_between: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    summary: {
        backgroundColor: colors.white,
        padding: 5,
        flex: 1,
        borderRadius: 5,
        margin: 5,
        alignItems: 'center'
    },
    summaryText: {
        color: colors.darkLight,
        fontSize: 14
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
    bannerIcon: {
        backgroundColor: colors.darkLight,
        padding: 10,
        margin: 2,
        borderRadius: 5,
    },
    actionMenuIcon: {
        color: colors.default,
    },
    detail_text: {
        flex: 1,
        opacity: 0.5,
        fontSize: 10,
    },
    detail_icon: {
        fontSize: 10,       
    }
}); 

export default PurgingHistoryDetail;