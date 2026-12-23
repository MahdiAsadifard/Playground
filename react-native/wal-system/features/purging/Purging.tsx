import React, { useState } from "react";
import { StyleSheet, View, Text } from "react-native";

import CameraContainer  from "../../components/camera/CameraContainer";
import ListView from "../../components/list/ListView";
import ButtonContainer from "../../components/Button/ButtonContainer";
import PurgingHistory from "./history";

import * as Storage from "../../common/mmkv/mmkvStorage"
import { ImmkvObject } from "../../common/mmkv/types";
import { ScannedLabel }  from "../../types/camera";

interface IProps {};

const Purging: React.FC<IProps> = () : React.ReactNode => {
    const [scannedLabels, setScannedLabels] = useState<ScannedLabel[]>([]);
    const [visiblePurging, setVisiblePurging] = useState<boolean>(false);
    const [visibleHistory, setVisibleHistory] = useState<boolean>(false);
    const [purgeId, setPurgeId] = useState<string>();
    
    const onCameraCallback = (labels: ScannedLabel[]) => {
        console.log("====", labels)
        if(labels.length === 0) {
            labels.push({
                allLocations: [],
                casePack: "0",
                labelId: "0",
                primaryLocation: "0",
                productName: "NOT_FOUND",
                upc: ""
            })
        }
        setScannedLabels(prev => [...prev, ...labels]);
    }

    const createNewPurning = () => {
        const newPurgeId = "PURGE_ID_" + new Date().toISOString().slice(0, 19);
        const initPurge: ScannedLabel[] = [{
            allLocations: [],
            casePack: "0",
            labelId: "0",
            primaryLocation: "0",
            productName: "NOT_FOUND",
            upc: ""
        }];

        const newPurging: ImmkvObject<ScannedLabel[]> = {
            name: newPurgeId,
            object: initPurge
        };
        
        Storage.setObject(newPurging);
        setPurgeId(newPurgeId);
        setVisiblePurging(true);
    };

    if(visiblePurging) {
        return (
        <View style={Styles.container}>
            <CameraContainer callback={onCameraCallback} />
            <ListView data={scannedLabels} />
            <ButtonContainer 
                text="Back"
                onClick={() => {
                    setVisiblePurging(false);
                }}
            />
        </View>
        );
    };

    if(visibleHistory) return <PurgingHistory callback={() => setVisibleHistory(false)} />;
    
     return (
        <View style={Styles.container}>
            <View style={Styles.box}>
                <ButtonContainer 
                    //iconName="plus-square-o"
                    text="Create new purging"
                    containerStyle = {{
                        alignSelf: 'center',
                        backgroundColor: 'white',
                    }}
                    iconStyle= {{
                        fontSize: 50
                    }}
                    textStyle={{
                        color: 'green'
                    }}
                    onClick={() => createNewPurning()}
                />
            </View>
            <View style={Styles.box}>
                <ButtonContainer 
                    //iconName="plus-square-o"
                    text="History"
                    containerStyle = {{
                        alignSelf: 'center',
                        backgroundColor: 'white',
                    }}
                    iconStyle= {{
                        fontSize: 50
                    }}
                    textStyle={{
                        color: 'green'
                    }}
                    onClick={() => {
                        setVisibleHistory(true);
                        // setVisiblePurging(false)
                    }}
                />
            </View>
        </View>
     );
};

const Styles = StyleSheet.create({
    container: {
        flex: 1,
        alignContent: 'center',
        justifyContent: 'center',
    },
    box: {
        padding: 10
    }
});

export default Purging;