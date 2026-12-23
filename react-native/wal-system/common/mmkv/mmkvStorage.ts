import { createMMKV } from "react-native-mmkv";

import { ImmkvObject } from "./types";

const storage = createMMKV({
    id: 'wal-system',
});

export const setObject =  <T, >(keyValue: ImmkvObject<T> ) => storage.set(keyValue.name, JSON.stringify(keyValue.object));

export const getObject = <T, > (key: string): T | undefined => {
    const value = storage.getString(key);
    return value ? (JSON.parse(value) as T) : undefined;
};

export const getAllKeys = () : string[] => storage.getAllKeys();

export const remove = (key: string) : boolean => storage.remove(key);

export const removeAll = () => {
    const allKeys = getAllKeys();
    allKeys.map(key => {
        const isRemoved = remove(key);
        console.log(`Key removed: ${key} - ${isRemoved}`)
    });
}