import React, { PropsWithChildren, useState } from "react";
import { View, Text, StyleSheet, useWindowDimensions } from "react-native";
import {colors } from '../../common/global';


interface IProps extends PropsWithChildren {

};
const banner: React.FC<IProps> = ({
    children
}): React.ReactNode => {

    const { width, height} = useWindowDimensions();
    const bannerHeight = height / 5;

    return (
        <View
            style={[styles.main, {height: bannerHeight}]}
        >
            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    main: {
        backgroundColor: colors.dark,
        paddingTop: 30,
    },
});

export default banner;