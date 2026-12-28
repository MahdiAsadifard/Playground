import React, { createContext, PropsWithChildren, useContext, useState  } from "react";

import Banner from "../../components/header/banner";

interface IProps extends PropsWithChildren {

};

interface IBannerContext {
    bannerContent: React.ReactNode;
    updateBannerContent: (content: React.ReactNode) => void;
};

const BannerContext = createContext<IBannerContext | undefined>(undefined);

export const BannerProvider: React.FC<IProps> = ({
    children
}) => {
    const [bannerContent, setBannerContent] = useState<React.ReactNode>(<></>);
    const updateBannerContent = (content: React.ReactNode) => setBannerContent(content);

    return (
        <BannerContext.Provider value={{ bannerContent, updateBannerContent }}>
            <Banner>
                {bannerContent}
            </Banner>
            {children}
        </BannerContext.Provider>
    );
};

export const useBanner = () => {
    const context = useContext(BannerContext);
    if(!context) throw new Error("useBanner must be used within a BannerProvider");
    
    return context;
};