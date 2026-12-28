import React, { useEffect, useState } from "react";
import { StyleSheet, View, Text } from "react-native";

import ButtonContainer from "../../components/Button/ButtonContainer";
import Purging from "./Purging";
import PurgingHistory from "./history";
import { colors, customStyles } from "../../common/global";
import { useBanner } from "../../common/hooks/bannerHook";

interface IProps {};

const PurgingContainer: React.FC<IProps> = () : React.ReactNode => {

    const { bannerContent, updateBannerContent } = useBanner();

    const [visiblePurging, setVisiblePurging] = useState<boolean>(false);
    
    const _banner = <>
        <View style={[customStyles.bannerContaner, {flex: 1}]}>
            <Text style={customStyles.bannerText}>Purging system</Text>
        </View>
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
    </>;

    useEffect(() => {
        updateBannerContent(_banner);

        return () => {
            updateBannerContent(null);
        }
    }, []);
    
    if(visiblePurging) {
        return (
            <Purging callback={() => setVisiblePurging(false)}  />
        );
    }

     return (
        <PurgingHistory
            setBannerContentHandler={(content: React.ReactNode) => updateBannerContent(content ??   _banner)}
        />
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