export const customizePurgingHeader = (headerText: string) : string => 
    headerText
    .replace('PURGE_ID_', '')
    .replace('T', ' ');   