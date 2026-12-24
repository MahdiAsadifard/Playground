import React, { useState, useEffect } from "react";
import { StyleSheet, View, Text, ActivityIndicator } from "react-native";

import CameraContainer  from "../../components/camera/CameraContainer";
import ListView from "../../components/list/ListView";
import ButtonContainer from "../../components/Button/ButtonContainer";

import * as Storage from "../../common/mmkv/mmkvStorage"
import { customizePurgingHeader } from "./helpers/helper";
import { ScannedLabel }  from "../../types/camera";

interface IProps {
    callback: () => Promise<void> | void;
    history?: {
        scannedId: string,
        scannedLabel?: ScannedLabel[],
    };
};

const Purging: React.FC<IProps> = ({
    callback,
    history = null
}) : React.ReactNode => {
    const [scannedLabels, setScannedLabels] = useState<ScannedLabel[]>([]);

    const [purgeId, setPurgeId] = useState<string>("PURGE_ID_" + new Date().toISOString().slice(0, 19));

    const isNewPurging = history === null;
    
    const onCameraCallback = (labels: ScannedLabel[]) => {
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

        const allLabels: ScannedLabel[] = [...scannedLabels, ...labels];
        setScannedLabels(allLabels);
        Storage.setObject({
            name: purgeId,
            object: allLabels
        });
    }

    useEffect(() => {
        if(!isNewPurging) {
            setPurgeId(history.scannedId);
            setScannedLabels(history.scannedLabel ?? []);
        }
    }, []);

    return (
        <View style={Styles.container}>
            <Text style= {{
                color: isNewPurging ? 'green': 'blue',
                alignSelf: 'center'
            }}>
                {isNewPurging ? 'New: ' : 'Continue: '}
                {customizePurgingHeader(purgeId)}
            </Text>
            <CameraContainer callback={onCameraCallback} />
            <ListView data={scannedLabels} />
            <ButtonContainer 
                text="Back"
                onClick={() => {
                    if(callback) callback();
                }}
                containerStyle={{margin: 10}}
            />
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