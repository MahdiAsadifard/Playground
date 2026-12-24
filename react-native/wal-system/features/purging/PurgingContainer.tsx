import React, { useState } from "react";
import { StyleSheet, View } from "react-native";

import ButtonContainer from "../../components/Button/ButtonContainer";
import Purging from "./Purging";
import PurgingHistory from "./history";

interface IProps {};

const PurgingContainer: React.FC<IProps> = () : React.ReactNode => {
    const [visiblePurging, setVisiblePurging] = useState<boolean>(false);
    
    if(visiblePurging) return <Purging callback={() => setVisiblePurging(false)}  />;

     return (
        <View style={Styles.container}>
            <View style={Styles.header}>
                <ButtonContainer 
                    onClick={() => setVisiblePurging(true)}
                    iconName="plus"
                    containerStyle={{
                        backgroundColor: 'transparent',
                        borderWidth: 0
                    }}
                    iconStyle={{
                        color: 'green',
                    }}
                />
            </View>
            <PurgingHistory />
        </View>
     );
};

const Styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    box: {
        padding: 10
    },
    header: {
        flexDirection: 'row',
        alignSelf: 'flex-end',
        padding: 10,
    },
});

export default PurgingContainer;