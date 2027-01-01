import React, { useState, useEffect } from "react";
import { StyleSheet, View, Text, ScrollView, useWindowDimensions, Platform } from "react-native";

import CameraContainer  from "../../components/camera/CameraContainer";
import ListView from "../../components/list/ListView";
import ButtonContainer from "../../components/Button/ButtonContainer";
import TextboxContainer from "../../components/Textbox/TextboxContainer";

import * as Storage from "../../common/mmkv/mmkvStorage"
import { customizePurgingHeader } from "./helpers/helper";
import { ScannedLabel }  from "../../types/camera";
import { useBanner } from "../../common/hooks/bannerHook";
import { colors, customStyles } from "../../common/global";

interface IProps {
    callback: () => Promise<void> | void;
    history?: {
        scannedId: string,
        scannedLabel?: ScannedLabel[],
    };
    bannerInfo?: {
        title?: string;
       HeaderText?: string;
    };
};

const Purging: React.FC<IProps> = ({
    callback,
    history = null,
    bannerInfo = null,
}) : React.ReactNode => {

    const {  updateBannerContent } = useBanner();
    const { height } = useWindowDimensions();

    const [scannedLabels, setScannedLabels] = useState<ScannedLabel[]>([]);
    const [productList, setProductList] = useState<ScannedLabel[]>([]);
    const [visibleCamera, setVisibleCamera] = useState<boolean>(true);

    const [purgeId, setPurgeId] = useState<string>("PURGE_ID_" + new Date().toISOString().slice(0, 19));

    const isNewPurging = history === null;
    const defaulHeaderTitle = "Scan Session";
    const defaultHeaderText = isNewPurging ? "New Scan/Item Capture" : customizePurgingHeader(history.scannedId);
    
    const onCameraCallback = (labels: ScannedLabel[]) => {
        setProductList([]);
        if(labels.length === 0) {
            labels.push({
                id: crypto.randomUUID(),
                allLocations: [],
                casePack: "0",
                labelId: "0",
                primaryLocation: "0",
                productName: "NOT_FOUND",
                upc: ""
            })
        }
        // set a unique id if not exists
        labels.map(l => l.id ?? crypto.randomUUID());
        setProductList(labels);

// console.log("onCameraCallback: ", labels);
        // const allLabels: ScannedLabel[] = [...scannedLabels, ...labels];
        // setScannedLabels(allLabels);
        // Storage.setObject({
        //     name: purgeId,
        //     object: allLabels
        // });
    }

    const updateProduct = (label: ScannedLabel)=>{
        setProductList(prev => 
            prev.map(l => l.id === label.id ? label : l)
        );
    };

    const saveProduct = (label: ScannedLabel) => {
        console.log(label)

/*
        - find list from storage by purgeId 
            - Create is not exist
        - add new item to list

*/

        // Storage.setObject({
        //     name: purgeId,
        //     object: allLabels
        // });
    }
    const removeProduct = (label: ScannedLabel) => {
        console.log(label)

        /*
        - find list from storage by purgeId
        - remove item from list
        - make sure list saved        
        */
    }

    const banner = (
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
                <Text style={[styles.text, {color: 'white', fontSize: 18 }]}>{bannerInfo?.title ?? defaulHeaderTitle}</Text>
            </View>
            <Text style={[styles.text, {color: 'white', fontSize: 18, padding: 10 }]}>
                {bannerInfo?.HeaderText ?? defaultHeaderText}
            </Text>
            <View style={[styles.row, {justifyContent: 'flex-end', padding: 10}]}>
                <ButtonContainer
                    text={"Hide/show Camera"}
                    onClick={() => setVisibleCamera((prev) => !prev)}
                    containerStyle={{
                        backgroundColor: colors.transparent,
                    }}
                />
            </View>
        </>
    );

    useEffect(() => {
        updateBannerContent(banner);

        if(!isNewPurging) {
            setPurgeId(history.scannedId);
            setScannedLabels(history.scannedLabel ?? []);
        }
    }, []);

    return (
        < >
            {visibleCamera && (
                <View style={{height: height * 0.4}}>
                    <CameraContainer callback={onCameraCallback} />
                </View>
            )}
            <ScrollView 
                style={{flex: 1}}
                automaticallyAdjustKeyboardInsets={true}
                keyboardShouldPersistTaps="handled"
            >
                {productList?.map((label) => {
                    return (
                    <View
                        style={[styles.padding, styles.box]}
                        key={label.id}
                    >
                        <TextboxContainer
                            placeholder={"Product Name"}
                            iconName="barcode"
                            value={label.productName ?? ""}
                            onTextChanged={(text) => {
                                updateProduct({...label, productName: text});
                            }}
                        />
                        <Text style={[styles.description]}>ID: {label.id ?? "..."}</Text>
                        <TextboxContainer
                            placeholder={"Location"}
                            iconName="location-arrow"
                            value={label.primaryLocation ?? ""}
                            onTextChanged={(text) => {
                                updateProduct({...label, primaryLocation: text});
                            }}
                        />
                        <TextboxContainer
                            placeholder={"All Locations"}
                            iconName="location-arrow"
                            value={label.allLocations?.join(", ") ?? ""}
                            onTextChanged={(text) => {
                                updateProduct({...label, allLocations: text.split(", ").map((s) => s.trim())});
                            }}
                        />
                        <TextboxContainer
                            placeholder={"UPC/Barcode"}
                            iconName="barcode"
                            value={label.upc ?? ""}
                            onTextChanged={(text) => {
                                updateProduct({...label, upc: text});
                            }}
                        />
                        <View style={[styles.row]}>
                            <TextboxContainer
                                placeholder={"Label ID"}
                                iconName="tag"
                                containerStyle={{
                                    flex: 1
                                }}
                                value={label.labelId ?? ""}
                                onTextChanged={(text) => {
                                    updateProduct({...label, labelId: text});
                                }}
                            />
                            <TextboxContainer
                                placeholder={"Case Pack"}
                                iconName="star-half-empty"
                                containerStyle={{
                                    flex: 1
                                }}
                                value={label.casePack ?? ""}
                                onTextChanged={(text) => {
                                    updateProduct({...label, casePack: text});
                                }}
                            />
                        </View>
                        <View style={[styles.row, {
                            marginTop: 10,
                            justifyContent: 'space-around'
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
                                   removeProduct(label);
                                }}
                                containerStyle = {{
                                    backgroundColor: colors.danger,
                                    borderRadius: 15,
                                    paddingHorizontal: 10,
                                }}
                                />
                            <ButtonContainer 
                                iconName="save"
                                text= "Save"
                                textStyle={{
                                    color: colors.whiteSoft
                                }}
                                iconStyle={{
                                    color: colors.whiteSoft
                                }}
                                onClick={() => {
                                    saveProduct(label);
                                }}
                                containerStyle = {{
                                    backgroundColor: colors.darkLight,
                                    borderRadius: 15,
                                    paddingHorizontal: 20,
                                }}
                            />
                        </View>
                    </View>
                    );
                })}
            </ScrollView>
        </>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignContent: 'center',
        justifyContent: 'center',
    },
    padding: {
        padding: 10
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-around'
    },
    bannerIcon: {
        backgroundColor: colors.darkLight,
        padding: 10,
        margin: 2,
        borderRadius: 5,
    },
    text: {
        fontSize: 14,
        color: 'black'
    },
    description: {
        fontSize: 10,
        color: colors.darkLight,
        opacity: 0.5,
    },
    box: {
        margin: 10,
        // backgroundColor: colors.box,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: colors.darkLight,
    }
});

export default Purging;