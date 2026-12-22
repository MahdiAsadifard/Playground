import React, { useState } from "react";
import { StyleSheet, View, Text } from "react-native";

import { ScannedLabel }  from "../../types/camera";
import CameraContainer  from "../../components/camera/CameraContainer";
import ListView from "../../components/list/ListView";



interface IProps {};

const Purging: React.FC<IProps> = () : React.ReactNode => {
    const [scannedLabels, setScannedLabels] = useState<ScannedLabel[]>([]);
    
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
    return (
        <View style={Styles.container}>
            <CameraContainer callback={onCameraCallback} />
            <ListView data={scannedLabels} />
        </View>
    );
};

const Styles = StyleSheet.create({
    container: {
        flex: 1
    },
});

export default Purging;