
import { CameraView, CameraType, useCameraPermissions, Camera } from "expo-camera";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useState, useRef } from "react";
import {
    StyleSheet,
    View,
    Text,
    ActivityIndicator,
 } from "react-native";
 import { recognizeText, type OcrResult } from "expo-ocr-kit";
 import type { CameraPictureOptions, CameraCapturedPicture } from "expo-camera/build/Camera.types";
 import * as Crypto from "expo-crypto";
 import { ScannedLabel } from "../../types/camera";

 import ModalContainer from "../Modal/ModalContainer";
import ButtonContainer from "../Button/ButtonContainer";


interface IProps {
    callback: (labels: ScannedLabel[]) => void;
};
const CameraContainer: React.FC<IProps> = ({
    callback
}) : React.ReactNode => {

    const insets = useSafeAreaInsets();

    const [loading, setLoading] = useState<boolean>(false);
    const [cameraFacing, setCameraFacing] = useState<CameraType>("back");
    const [ permission, requestPermission ] = useCameraPermissions();
    const [rawText, setRawText] = useState<string | null>("");
    const [visibleModal, setVisibleModal] = useState<boolean>(false);
    const [enableTourch, setEnableTourch] = useState<boolean>(false);
    const [isCameraReady, setIsCameraReady] = useState<boolean>(false);

    const cameraRef = useRef<CameraView>(null);

    if(!permission){
        return <View style={Styles.container}>
            <Text>Requesting permission, please wait...</Text>
        </View>;
    }

    if(!permission.granted){
        return <View style={[
            Styles.container,
            {
                alignItems: 'center',
               justifyContent: 'center',
            }]}>
            <Text style={{
                fontWeight: 'bold',
                fontSize: 18
            }}>Permission to access camera is required.</Text>
            <ButtonContainer 
                text="Grant permission"
                onClick={requestPermission}
                textStyle= {{
                }}
            />
        </View>;
    }

    const toggleCameraFacing = () => {
        setCameraFacing((current) => (current === "back" ? "front" : "back"));
    }

    const onBarcodeScanned = (e: any) => {
        // console.log("Barcode scanned:", e);
    };

    const onTakePictureAsync = async (
        options: CameraPictureOptions = {
            quality: 0.8,
            skipProcessing: true
        }
    )=>{
        if (!cameraRef.current || !isCameraReady || loading) return;
        
        setLoading(true);       
        try {
            const photo: CameraCapturedPicture | undefined = await cameraRef.current?. takePictureAsync(options);
            if(photo) {
                const labels: ScannedLabel[] = await ocr(photo.uri);
                if(callback && labels && labels.length > 0) 
                {
                    callback(labels);
                }    
            }
            
        } catch (error) {
            console.error("Capture or OCR failed:", error);            
        }
        finally {
            setLoading(false);
        }
    };

    const ocr = async (url: string) : Promise<ScannedLabel[]> => {
        try {
            const result: OcrResult = await recognizeText(url);
            setRawText(`${url} \n\n  ${result.text}`)
            const modified = parseLabelsFromOcr(result.text);
            return modified
        } catch (error) {
            console.error('OCR error')
        }
        return [];
    };

    const onRawText = () => {
        setVisibleModal(true);
    };

    const onTourchHandler = () => {
        setEnableTourch(prev => !prev)
    };

    const parseLabelsFromOcr = (ocrText: string): ScannedLabel[] => {
        // Split into sections starting right before each product line + "Label ID:"
        const itemChunks = ocrText.split(/(?=^.+[\r\n]+Label ID:\s*\d+)/gm);
        return itemChunks
            .map((chunk) => chunk.trim())
            .filter((chunk) => /Label ID:\s*\d+/i.test(chunk))
            .map((chunk) => {
                const lines = chunk.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

                // 1. Product Name: The line immediately preceding "Label ID:"
                const labelLineIndex = lines.findIndex((l) => /^Label ID:/i.test(l));
                const productName = labelLineIndex > 0 ? lines[labelLineIndex - 1] : "Unknown Product";

                // 2. Label ID
                const labelIdMatch = chunk.match(/Label ID:\s*(\d+)/i);
                const labelId = labelIdMatch ? labelIdMatch[1] : "";

                // 3. UPC (Handles OCR misreads like "UPC:", "IIPG:", "UPG:", etc. followed by 11-14 digits)
                const upcMatch = chunk.match(/(?:UPC|IIPG|UPG|IPC)[\s:]+(\d{11,14})/i);
                const casePackMatch = chunk.match(/(?:Case\s*Pack|Pack|CP)[:\s#-]*?(\d+)/i);
                const upc = upcMatch ? upcMatch[1] : null;
                const casePack =  casePackMatch ? casePackMatch[1] : null;

                // 4. Locations (Matches X00_00_00 pattern)
                const locRegex = /\b([A-Z])(\d{1,2})[\s_]+(\d{1,2})[\s_]+(\d{1,2})\b/gi;
                const allLocations = [...chunk.matchAll(locRegex)].map(
                    ([, letter, p1, p2, p3]) => `${letter.toUpperCase()}${p1}_${p2}_${p3}`
                );

                return {
                    id: Crypto.randomUUID(),
                    productName,
                    labelId,
                    upc,
                    casePack,
                    primaryLocation: allLocations[0],
                    allLocations: allLocations,
                    scannedAt: new Date().toUTCString(),
                };
            });
    };

    if(visibleModal) {
        return (
            <ModalContainer
                headerText="OCR Text"
                visibleModal={visibleModal}
                onClosed={() => setVisibleModal(false)}
            >
                <Text style={Styles.modalText}>{rawText}</Text>
            </ModalContainer>
        );
    }

    return(
        <>
        <CameraView 
            style={Styles.container}
            facing={cameraFacing}
            // barcodeScannerSettings={{
            //     barcodeTypes: ["qr", "ean13", "ean8", "upc_e", "code39", "code93", "code128", "pdf417", "aztec", "datamatrix", "itf14", "codabar", "upc_a"]
            // }}
            // onBarcodeScanned={onBarcodeScanned}
            // takePictureAsync={onTakePictureAsync}
            onCameraReady={()=>{
                setIsCameraReady(true);
            }}
            ref={cameraRef}
            enableTorch={enableTourch}
            // flash="on"
        >                
            <View style={[Styles.actionsContainer, {
                bottom: insets.top
            }]}>
                {loading ? (
                    <ActivityIndicator size="small" color="white"/>
                ) : (
                    <>
                        <ButtonContainer 
                            onClick={onTakePictureAsync}
                            iconName="camera"
                            containerStyle={Styles.cameraActionButton}
                        />
                        <ButtonContainer 
                            onClick={toggleCameraFacing}
                            iconName="refresh"
                            containerStyle={Styles.cameraActionButton}
                        />
                        <ButtonContainer 
                            onClick={onTourchHandler}
                            iconName="flash"
                            containerStyle={Styles.cameraActionButton}
                        />
                        <ButtonContainer 
                            onClick={onRawText}
                            iconName="text-width"
                            containerStyle={Styles.cameraActionButton}
                        />
                    </>
                )}
            </View>
        </CameraView>
        </>
    );
};

const Styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    actionsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        position: 'absolute',
        width: '100%',
    },
    modalText: {
        padding: 10,
        borderWidth: 1,
        borderColor: 'grey',
        borderRadius: 5,
        margin: 5
    },
    cameraActionButton: {
        backgroundColor: 'transparent',
        padding: 10,
        borderColor: 'transparent'
    }
});

export default CameraContainer;