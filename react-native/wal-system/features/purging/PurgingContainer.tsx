import React, { useEffect, useState } from "react";
import { StyleSheet, View, Text } from "react-native";

import ButtonContainer from "../../components/Button/ButtonContainer";
import Purging from "./Purging";
import PurgingHistory from "./history";
import { colors, customStyles } from "../../common/global";
import { useBanner } from "../../common/hooks/bannerHook";
import BottomTabs from "../../components/tabs/BottomTabs";
import { BottomTabItems } from "../../types/puring";

interface IProps {};


const PurgingContainer: React.FC<IProps> = () : React.ReactNode => {

    const { updateBannerContent } = useBanner();

    const [visiblePurging, setVisiblePurging] = useState<boolean>(false);
    const [visibleHistory, setVisibleHistory] = useState<boolean>(true);
    
    const _banner = <>
        <View style={[customStyles.bannerContaner, {flex: 1}]}>
            <Text style={customStyles.bannerText}>Purging system</Text>
        </View>
        <View style={styles.header}>
            <ButtonContainer 
                onClick={() => toggleBottomTabs(BottomTabItems.PURGING)}
                iconName="camera"
                containerStyle={{
                    backgroundColor: 'transparent',
                    borderWidth: 0
                }}
                iconStyle={{
                    color: colors.white,
                    paddingHorizontal: 10,
                    backgroundColor: colors.darkLight,
                    padding: 10,
                    margin: 2,
                    borderRadius: 5,
                }}
            />
        </View>
    </>;

    const toggleBottomTabs = (item: BottomTabItems) => {
        switch(item) {
            case BottomTabItems.PURGING:
                setVisiblePurging(true);
                setVisibleHistory(false);
                break;
            case BottomTabItems.HISTORY:
                setVisibleHistory(true);
                setVisiblePurging(false);
                break;
            default:
                setVisiblePurging(false);
                setVisibleHistory(false);
        }
    }

    useEffect(() => {
        updateBannerContent(_banner);

        return () => {
            updateBannerContent(null);
        }
    }, []);
    

     return (
        <>
            {visiblePurging && <Purging
                callback={() => {
                    toggleBottomTabs(BottomTabItems.HISTORY);
                    updateBannerContent(_banner);
                }}
            />}
            {visibleHistory &&  <PurgingHistory
                setBannerContentHandler={(content: React.ReactNode) => {
                    updateBannerContent(content ??   _banner);
                }}
            />}
            {/* <BottomTabs
                items={[
                    {
                        iconName: "plus",
                        text: "New Purging",
                        onClick: () => toggleBottomTabs(BottomTabItems.PURGING)
                    },
                    {
                        iconName: "history",
                        text: "History",
                        onClick: () => toggleBottomTabs(BottomTabItems.HISTORY)
                    }
                ]}
            /> */}
        </>
     );
};

const styles = StyleSheet.create({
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
    row: {
        flexDirection: 'row',
        justifyContent: 'space-around'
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

export default PurgingContainer;